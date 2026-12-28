"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { converters, formats, formatName, getConverter, getTemplate, getTool, detectFormat, tools } from "@/lib/catalog";
import {
  analyse,
  comparesSamples,
  converterStep,
  newUid,
  passableOutputs,
  sampleSheetExample,
  sheetHelp,
  settingProblems,
  sharedSettings,
  stepName,
  stepOutput,
  stepSettings,
  usesControl,
  toShellScript,
  toolNumbers,
  toolStep,
  type Link as PipeLink,
  type Pipeline,
  type Step,
} from "@/lib/pipeline";
import { savePipelineAction } from "@/lib/actions";
import { loadSaved, savePipeline, type SavedPipeline } from "@/lib/storage";
import type { Converter, Setting } from "@/lib/types";
import { ConversionLabel, ConverterIcon, ConverterMark, LossTag, ToolIcon } from "../converter";
import { Arrow, FormatChip } from "../ui";
import { LossDialog, type LossRequest } from "./LossDialog";
import { SettingField, StepSettings } from "./SettingField";

type DragPayload = { kind: "tool"; id: string } | { kind: "converter"; id: string } | { kind: "move"; uid: string };

const DRAG_MIME = "application/x-pipeomics";

interface Initial {
  pipeline: Pipeline;
  name: string;
  savedId: string | null;
}

/** Starting state from the URL: a template, a saved pipeline, or a single tool. */
function initialState(params: URLSearchParams, fromAccount: SavedPipeline | undefined): Initial {
  const blank: Initial = { pipeline: { input: "fastq", steps: [] }, name: "Untitled pipeline", savedId: null };
  const templateId = params.get("template");
  const saved = params.get("saved");
  const add = params.get("add");
  if (templateId) {
    const t = getTemplate(templateId);
    if (t) return { pipeline: { input: t.input, steps: t.steps.map((id) => toolStep(id, t.outputs?.[id], t.settings?.[id])) }, name: t.name, savedId: null };
  } else if (fromAccount) {
    return { pipeline: fromAccount.pipeline, name: fromAccount.name, savedId: fromAccount.id };
  } else if (saved && typeof window !== "undefined") {
    const entry = loadSaved().find((p) => p.id === saved);
    if (entry) return { pipeline: entry.pipeline, name: entry.name, savedId: entry.id };
  } else if (add) {
    const tool = getTool(add);
    if (tool) return { ...blank, pipeline: { input: tool.inputs[0], steps: [toolStep(tool.id)] } };
  }
  return blank;
}

interface BuilderProps {
  /** Pipelines are saved in the account. Otherwise, in this browser. */
  accounts: boolean;
  /** The pipeline of the account named in the URL. */
  saved?: SavedPipeline;
}

/** Remounts the builder when the URL changes (another template or saved pipeline). */
export function Builder(props: BuilderProps) {
  const params = useSearchParams().toString();
  return <BuilderView key={params} query={params} {...props} />;
}

function BuilderView({ query, accounts, saved }: BuilderProps & { query: string }) {
  const [initial] = useState(() => initialState(new URLSearchParams(query), saved));
  const [pipeline, setPipeline] = useState<Pipeline>(initial.pipeline);
  const [name, setName] = useState(initial.name);
  const [savedId, setSavedId] = useState<string | null>(initial.savedId);
  const [fileName, setFileName] = useState<string | null>(null);
  const [lossRequest, setLossRequest] = useState<LossRequest | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [runOpen, setRunOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveProblem, setSaveProblem] = useState<{ text: string; signIn?: boolean } | null>(null);

  const analysis = useMemo(() => analyse(pipeline), [pipeline]);
  const shared = useMemo(() => sharedSettings(pipeline), [pipeline]);
  const problems = useMemo(() => settingProblems(pipeline), [pipeline]);
  const numbers = toolNumbers(pipeline.steps);
  const toolCount = pipeline.steps.filter((s) => s.kind === "tool").length;
  const converterCount = pipeline.steps.length - toolCount;

  function flash(msg: string) {
    setNotice(msg);
    setTimeout(() => setNotice((n) => (n === msg ? null : n)), 3500);
  }

  function insertSteps(index: number, steps: Step[]) {
    setPipeline((p) => ({ ...p, steps: [...p.steps.slice(0, index), ...steps, ...p.steps.slice(index)] }));
  }

  /** Inserts converters, asking first when one of them loses information. */
  function requestConverters(index: number, path: Converter[]) {
    if (path.some((c) => c.loss)) {
      setLossRequest({ converters: path, onConfirm: () => insertSteps(index, path.map((c) => converterStep(c, true))) });
    } else {
      insertSteps(index, path.map((c) => converterStep(c)));
    }
  }

  function addTool(toolId: string, index = pipeline.steps.length) {
    insertSteps(index, [toolStep(toolId)]);
    const before = pipeline.steps.slice(0, index).filter((s) => s.kind === "tool").length;
    flash(`${getTool(toolId)?.name} added at step ${before + 1}.`);
  }

  function addConverter(id: string, index = pipeline.steps.length) {
    const c = getConverter(id);
    if (c) requestConverters(index, [c]);
  }

  function moveStep(uid: string, to: number) {
    setPipeline((p) => {
      const from = p.steps.findIndex((s) => s.uid === uid);
      if (from < 0) return p;
      const steps = [...p.steps];
      const [s] = steps.splice(from, 1);
      steps.splice(to > from ? to - 1 : to, 0, s);
      return { ...p, steps };
    });
  }

  function removeStep(uid: string) {
    setPipeline((p) => ({ ...p, steps: p.steps.filter((s) => s.uid !== uid) }));
  }

  function setOutput(uid: string, output: string) {
    setPipeline((p) => ({ ...p, steps: p.steps.map((s) => (s.uid === uid && s.kind === "tool" ? { ...s, output } : s)) }));
  }

  function setStepSetting(uid: string, id: string, value: string) {
    setPipeline((p) => ({
      ...p,
      steps: p.steps.map((s) => (s.uid === uid && s.kind === "tool" ? { ...s, settings: { ...s.settings, [id]: value } } : s)),
    }));
  }

  function onDrop(index: number, e: React.DragEvent) {
    e.preventDefault();
    const raw = e.dataTransfer.getData(DRAG_MIME);
    if (!raw) return;
    const payload = JSON.parse(raw) as DragPayload;
    if (payload.kind === "tool") addTool(payload.id, index);
    else if (payload.kind === "converter") addConverter(payload.id, index);
    else moveStep(payload.uid, index);
  }

  function onFile(file: File | undefined) {
    if (!file) return;
    setFileName(file.name);
    const f = detectFormat(file.name);
    if (f) {
      setPipeline((p) => ({ ...p, input: f.id }));
      flash(`Detected ${f.name} from the file name.`);
    } else {
      flash("Format not recognised from the file name. Pick it from the list.");
    }
  }

  function saveInBrowser() {
    const id = savedId ?? newUid();
    savePipeline({ id, name, savedAt: new Date().toISOString(), pipeline });
    return id;
  }

  async function save() {
    setSaveProblem(null);
    if (!accounts) {
      setSavedId(saveInBrowser());
      flash("Saved to your workspace (in this browser).");
      return;
    }
    setSaving(true);
    try {
      const result = await savePipelineAction(savedId, name, pipeline);
      if ("id" in result) {
        setSavedId(result.id);
        flash("Saved to your account.");
      } else if (result.error === "signed-out") {
        // Nothing is lost: the workspace offers to bring this copy into the account.
        saveInBrowser();
        setSaveProblem({ text: "You were signed out. We kept a copy in this browser: sign in to add it to your account.", signIn: true });
      } else if (result.error === "full") {
        setSaveProblem({ text: "Your account already holds 500 pipelines. Delete one from My pipelines, then save again." });
      } else {
        setSaveProblem({ text: "This pipeline could not be saved. Download it as a script to keep it." });
      }
    } catch {
      setSaveProblem({ text: "Not saved: the server did not answer. Check your connection and try again." });
    } finally {
      setSaving(false);
    }
  }

  function download(content: string, type: string, fileName: string) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  }

  function downloadScript() {
    download(toShellScript(pipeline, name), "text/x-shellscript", `${name.replace(/[^\w-]+/g, "_").toLowerCase() || "pipeline"}.sh`);
  }

  const issues = analysis.links.filter((l) => l.status !== "ok").length;

  return (
    <>
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 pt-4 lg:py-6 grid gap-6 sm:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[280px_1fr_300px]">
        <Palette
          open={adding}
          onClose={() => setAdding(false)}
          onAddTool={(id) => {
            addTool(id);
            setAdding(false);
          }}
          onAddConverter={(id) => {
            addConverter(id);
            setAdding(false);
          }}
        />

        <section aria-label="Pipeline" className="flex flex-col gap-0 min-w-0">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <label htmlFor="pipe-name" className="sr-only">Pipeline name</label>
            <input
              id="pipe-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="font-display text-lg lg:text-2xl font-semibold bg-transparent border border-transparent hover:border-bd focus:border-bd rounded-lg px-2 py-1 flex-1 min-w-0"
            />
          </div>

          <div className="bg-sf border border-bd rounded-2xl p-4 flex flex-col gap-3">
            <span className="text-xs font-semibold text-mu uppercase tracking-wider">Input data</span>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-sm">
                Format
                <select
                  value={pipeline.input}
                  onChange={(e) => setPipeline((p) => ({ ...p, input: e.target.value }))}
                  className="h-10 px-2 rounded-lg border border-bd bg-sf text-tx"
                >
                  {formats
                    .filter((f) => f.id !== "html")
                    .map((f) => (
                      <option key={f.id} value={f.id}>{f.name}</option>
                    ))}
                </select>
              </label>
              {pipeline.input === "fastq" && (
                <label className="flex items-center gap-2 text-sm">
                  Reads
                  <select
                    value={pipeline.paired ? "paired" : "single"}
                    onChange={(e) => setPipeline((p) => ({ ...p, paired: e.target.value === "paired" }))}
                    className="h-10 px-2 rounded-lg border border-bd bg-sf text-tx"
                  >
                    <option value="single">One file (single-end)</option>
                    <option value="paired">Two files (paired-end)</option>
                  </select>
                </label>
              )}
              {pipeline.input === "cell-reads" && <span className="text-sm text-mu">Two files: R1 (barcodes), then R2 (RNA)</span>}
              <label className="inline-flex items-center min-h-10 px-3 rounded-lg border border-dashed border-bd text-sm cursor-pointer hover:bg-sf2">
                <input type="file" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
                {fileName ? `File: ${fileName}` : "Choose a file to detect its format"}
              </label>
            </div>
            <span className="text-xs text-mu">Your file stays on your computer: only its name is read, to detect the format.</span>
            {shared.map((s) => (
              <SettingField
                key={s.id}
                setting={s}
                values={pipeline.settings}
                onChange={(value) => setPipeline((p) => ({ ...p, settings: { ...p.settings, [s.id]: value } }))}
              />
            ))}
            {usesControl(pipeline) && (
              <p className="m-0 rounded-xl bg-acs p-3 text-sm">
                <span className="font-semibold">This pipeline uses a control sample.</span> Its script takes the files of your sample, then those of the
                control, in the same format. Both go through the same steps.
              </p>
            )}
            {comparesSamples(pipeline) && (
              <div className="rounded-xl bg-acs p-3 text-sm flex flex-col items-start gap-2">
                <span>
                  <span className="font-semibold">This pipeline compares samples.</span> {sheetHelp(pipeline)}
                </span>
                <button
                  type="button"
                  onClick={() => download(sampleSheetExample(pipeline), "text/tab-separated-values", "samples.tsv")}
                  className="min-h-9 px-3 rounded-lg bg-sf border border-bd font-medium cursor-pointer hover:bg-sf2"
                >
                  Download an example sheet
                </button>
              </div>
            )}
          </div>

          <DropZone index={0} onDrop={onDrop} empty={pipeline.steps.length === 0} />

          {pipeline.steps.map((step, i) => (
            <div key={step.uid} className="flex flex-col">
              <LinkView
                link={analysis.links[i]}
                besideConverter={step.kind === "converter" || pipeline.steps[i - 1]?.kind === "converter"}
                onFix={(path) => requestConverters(i, path)}
              />
              {step.kind === "converter" ? (
                <ConverterConnector
                  step={step}
                  index={i}
                  count={pipeline.steps.length}
                  onRemove={() => removeStep(step.uid)}
                  onMove={(to) => moveStep(step.uid, to)}
                />
              ) : (
                <ToolCard
                  step={step}
                  number={numbers[i]}
                  passedOn={analysis.passedOn[i]}
                  index={i}
                  count={pipeline.steps.length}
                  onRemove={() => removeStep(step.uid)}
                  onMove={(to) => moveStep(step.uid, to)}
                  onOutput={(o) => setOutput(step.uid, o)}
                  settings={stepSettings(pipeline, step).map((s) => s.setting)}
                  onSetting={(id, value) => setStepSetting(step.uid, id, value)}
                />
              )}
              <DropZone index={i + 1} onDrop={onDrop} />
            </div>
          ))}

          {pipeline.steps.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-sm text-mu pl-2">
              Final result:
              {analysis.results.map((f) => (
                <FormatChip key={f} id={f} on />
              ))}
            </div>
          )}
        </section>

        <aside id="pipeline-status" aria-label="Pipeline status" className="scroll-mt-4 flex flex-col gap-4">
          <div className="bg-sf border border-bd rounded-2xl p-4 flex flex-col gap-3 sm:sticky sm:top-4 sm:max-lg:max-h-[calc(100dvh-6rem)] sm:max-lg:overflow-y-auto">
            <span className="font-display text-lg font-semibold">Status</span>
            {pipeline.steps.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className="inline-flex items-center gap-1.5 text-ac">
                  <ToolIcon /> {toolCount} {toolCount === 1 ? "tool" : "tools"}
                </span>
                <span className="inline-flex items-center gap-1.5 text-cv">
                  <ConverterIcon /> {converterCount} {converterCount === 1 ? "converter" : "converters"}
                </span>
              </div>
            )}
            {pipeline.steps.length === 0 ? (
              <p className="m-0 text-sm text-mu">Add tools from the list, or drag them into the pipeline.</p>
            ) : analysis.ready ? (
              <p className="m-0 text-sm text-ac font-medium">Every link is compatible.</p>
            ) : (
              <>
                {issues > 0 && (
                  <p className="m-0 text-sm text-rd font-medium">
                    {issues} {issues === 1 ? "link needs" : "links need"} attention.
                  </p>
                )}
                {problems.map((x) => (
                  <p key={`${x.step} ${x.label}`} className="m-0 text-sm text-rd">
                    <span className="font-medium">{x.step}, {x.label.toLowerCase()}:</span> {x.problem}
                  </p>
                ))}
              </>
            )}
            {analysis.lossySteps.length > 0 && (
              <div className="text-sm bg-ors text-or rounded-lg p-3 flex flex-col gap-1">
                <span className="font-semibold">Information is lost in this pipeline</span>
                {analysis.lossySteps.map((s) => (
                  <span key={s.uid}>{stepName(s)}</span>
                ))}
              </div>
            )}
            <button
              type="button"
              disabled={!analysis.ready}
              onClick={() => setRunOpen(true)}
              className="min-h-11 rounded-xl bg-ac text-sf font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Run analysis
            </button>
            <button
              type="button"
              disabled={pipeline.steps.length === 0 || problems.length > 0}
              onClick={downloadScript}
              className="min-h-11 rounded-xl border border-bd font-medium cursor-pointer hover:bg-sf2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Download as shell script
            </button>
            <button
              type="button"
              disabled={pipeline.steps.length === 0 || saving}
              onClick={save}
              className="min-h-11 rounded-xl border border-bd font-medium cursor-pointer hover:bg-sf2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {saving ? "Saving…" : accounts ? "Save to my account" : "Save to workspace"}
            </button>
            {saveProblem && (
              <p role="alert" className="m-0 text-sm text-rd">
                {saveProblem.text} {saveProblem.signIn && <a className="link" href="/sign-in?next=%2Fworkspace">Sign in</a>}
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                setPipeline((p) => ({ ...p, steps: [] }));
                setSavedId(null);
                setName("Untitled pipeline");
              }}
              className="text-sm text-mu underline cursor-pointer self-start"
            >
              Start over
            </button>
            <p role="status" aria-live="polite" className="m-0 text-sm text-ac min-h-5">{notice}</p>
          </div>
        </aside>

        {lossRequest && <LossDialog request={lossRequest} onClose={() => setLossRequest(null)} />}
        {runOpen && <RunDialog onClose={() => setRunOpen(false)} onDownload={downloadScript} />}
      </div>

      {/* Small screens: the tools open from here, over the pipeline. */}
      <div className="mt-6 lg:hidden sticky bottom-0 z-30 bg-sf border-t border-bd px-4 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] flex items-center gap-2">
        <a href="#pipeline-status" className="flex-1 min-w-0 min-h-11 flex flex-col justify-center text-sm leading-tight">
          <span className="font-semibold">{toolCount} {toolCount === 1 ? "tool" : "tools"}</span>
          <span className={!notice && (issues > 0 || problems.length > 0) ? "text-rd" : "text-mu"}>
            {notice ? notice : toolCount === 0 ? "Empty pipeline" : analysis.ready ? "Every link is compatible" : issues > 0 ? `${issues} to fix` : "A setting is missing"}
          </span>
        </a>
        <button type="button" onClick={() => setAdding(true)} className="min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold cursor-pointer">
          Add a tool
        </button>
      </div>
    </>
  );
}

function Palette({ open, onClose, onAddTool, onAddConverter }: { open: boolean; onClose: () => void; onAddTool: (id: string) => void; onAddConverter: (id: string) => void }) {
  const [tab, setTab] = useState<"tools" | "converters">("tools");
  const [q, setQ] = useState("");
  const [showLossy, setShowLossy] = useState(true);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Open on a small screen, the list covers the page: the page behind stays still, and Escape closes it.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const escape = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", escape);
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      document.removeEventListener("keydown", escape);
      document.body.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
    // Only opening and closing matter: onClose is a new function on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const needle = q.trim().toLowerCase();
  const toolList = tools
    .filter((t) => !needle || `${t.name} ${t.category} ${t.inputs.join(" ")} ${t.outputs.join(" ")}`.toLowerCase().includes(needle))
    .sort((a, b) => b.popularity - a.popularity);
  const convMatches = converters.filter((c) => !needle || `${c.from} ${c.to} ${c.tool}`.toLowerCase().includes(needle));
  const lossyCount = convMatches.filter((c) => c.loss).length;
  const convList = showLossy ? convMatches : convMatches.filter((c) => !c.loss);

  return (
    <aside
      aria-label="Tools and converters to add"
      role={open ? "dialog" : undefined}
      aria-modal={open || undefined}
      className={`${open ? "max-lg:fixed max-lg:inset-0 max-lg:z-50 max-lg:bg-bg max-lg:p-4" : "max-lg:hidden"} flex flex-col gap-3 lg:max-h-[calc(100vh-120px)] lg:sticky lg:top-4`}>
      <div className="lg:hidden flex items-center justify-between">
        <span className="font-display text-xl font-semibold">Add to the pipeline</span>
        <button ref={closeButton} type="button" onClick={onClose} className="min-h-11 px-3 text-ac font-medium cursor-pointer">Close</button>
      </div>
      <div role="tablist" className="shrink-0 flex gap-1 bg-sf2 rounded-xl p-1">
        {(["tools", "converters"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`flex-1 min-h-9 rounded-lg text-sm font-medium cursor-pointer capitalize inline-flex items-center justify-center gap-1.5 ${
              tab === t ? `bg-sf shadow-sm ${t === "tools" ? "text-ac" : "text-cv"}` : "text-mu"
            }`}
          >
            {t === "tools" ? <ToolIcon /> : <ConverterIcon />}
            {t}
          </button>
        ))}
      </div>
      <label htmlFor="pal-q" className="sr-only">Filter</label>
      <input id="pal-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter by name or format" className="shrink-0 h-10 px-3 rounded-xl border border-bd bg-sf" />
      <p className="m-0 text-xs text-mu shrink-0">
        {tab === "tools" ? "Tools analyse your data. Each one is a step of the pipeline." : "Converters only change the file format, between two tools."}
      </p>
      {tab === "converters" && (
        <label className="shrink-0 flex items-center gap-2.5 min-h-11 lg:min-h-8 text-sm cursor-pointer">
          <input type="checkbox" checked={showLossy} onChange={(e) => setShowLossy(e.target.checked)} className="size-4.5 shrink-0 accent-cv" />
          <span className="flex-1">Show converters that lose information</span>
          <span className="text-[13px] text-mu">{lossyCount}</span>
        </label>
      )}
      {tab === "converters" && !showLossy && convList.length === 0 && lossyCount > 0 && (
        <p role="status" className="m-0 text-sm text-mu shrink-0">Every converter that matches loses information. Tick the box to see {lossyCount === 1 ? "it" : "them"}.</p>
      )}
      <ul className="list-none m-0 p-0 flex flex-col gap-2 overflow-y-auto lg:pr-1 max-lg:flex-1 max-lg:grid max-lg:content-start sm:max-lg:grid-cols-2">
        {tab === "tools"
          ? toolList.map((t) => (
              <li
                key={t.id}
                draggable
                onDragStart={(e) => e.dataTransfer.setData(DRAG_MIME, JSON.stringify({ kind: "tool", id: t.id }))}
                className="bg-sf border border-bd rounded-xl p-3 flex flex-col gap-1.5 cursor-grab"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm inline-flex items-center gap-2">
                    <span className="text-ac"><ToolIcon /></span>
                    {t.name}
                  </span>
                  <button type="button" onClick={() => onAddTool(t.id)} aria-label={`Add ${t.name}`} className="min-h-11 lg:min-h-8 px-3.5 lg:px-2.5 rounded-lg border border-bd text-xs font-medium cursor-pointer hover:bg-sf2">
                    Add
                  </button>
                </div>
                <span className="text-xs text-mu">
                  {t.inputs.map(formatName).join(", ")} → {t.outputs.map(formatName).join(", ")}
                </span>
              </li>
            ))
          : convList.map((c) => (
              <li
                key={c.id}
                draggable
                onDragStart={(e) => e.dataTransfer.setData(DRAG_MIME, JSON.stringify({ kind: "converter", id: c.id }))}
                className="bg-cvs rounded-3xl py-2 pl-2 pr-2.5 flex items-center gap-2.5 cursor-grab"
              >
                <ConverterMark />
                <span className="flex-1 min-w-0 flex flex-col">
                  <ConversionLabel c={c} wrap />
                  <span className="text-xs text-mu">
                    with {c.tool}
                    {c.loss && <span className="block text-or font-medium">Loses information</span>}
                  </span>
                </span>
                <button type="button" onClick={() => onAddConverter(c.id)} aria-label={`Add ${formatName(c.from)} to ${formatName(c.to)} converter`} className="min-h-11 lg:min-h-8 px-3.5 lg:px-2.5 rounded-full border border-cv text-cv text-xs font-medium cursor-pointer hover:bg-sf">
                  Add
                </button>
              </li>
            ))}
      </ul>
    </aside>
  );
}

function DropZone({ index, onDrop, empty = false }: { index: number; onDrop: (i: number, e: React.DragEvent) => void; empty?: boolean }) {
  const [over, setOver] = useState(false);
  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        setOver(false);
        onDrop(index, e);
      }}
      className={`rounded-xl transition-all ${
        empty
          ? `my-3 min-h-28 border-2 border-dashed grid place-items-center text-sm text-mu ${over ? "border-ac bg-acs" : "border-bd"}`
          : `${over ? "h-12 my-1 border-2 border-dashed border-ac bg-acs" : "h-3"}`
      }`}
    >
      {!empty && !over && <span aria-hidden="true" className="block w-px h-full ml-6 bg-bd" />}
      {empty && "Drop a tool here, or use Add in the list"}
    </div>
  );
}

function LinkView({ link, besideConverter, onFix }: { link: PipeLink; besideConverter: boolean; onFix: (path: Converter[]) => void }) {
  if (link.status === "ok") {
    // A converter already names both formats, so the line alone is enough next to it.
    if (besideConverter) return <span aria-hidden="true" className="ml-6 w-px h-3 bg-bd" />;
    return (
      <div className="flex items-center gap-2 pl-6 py-1.5 text-xs text-mu">
        <span aria-hidden="true" className="w-px h-5 bg-bd" />
        <FormatChip id={link.format} link={false} /> compatible
      </div>
    );
  }
  if (link.status === "convert") {
    const label = link.path.map((c) => `${formatName(c.from)} → ${formatName(c.to)}`).join(", then ");
    return (
      <div className={`my-1.5 rounded-xl p-3 text-sm flex flex-wrap items-center gap-3 ${link.lossy ? "bg-ors text-or" : "bg-cvs text-cv"}`}>
        <ConverterIcon size={18} />
        <span className="flex-1 min-w-[200px]">
          {formatName(link.format)} does not fit here. Insert a converter ({label})?
          {link.lossy && " This conversion loses information."}
        </span>
        <button type="button" onClick={() => onFix(link.path)} className="min-h-9 px-3 rounded-lg bg-sf text-tx border border-bd font-medium cursor-pointer hover:bg-sf2">
          Insert converter
        </button>
      </div>
    );
  }
  return (
    <div className="my-1.5 rounded-xl p-3 text-sm bg-rds text-rd" role="alert">
      <span className="font-semibold">Incompatible. </span>
      {link.reason}
    </div>
  );
}

interface StepControls {
  index: number;
  count: number;
  onRemove: () => void;
  onMove: (to: number) => void;
}

function MoveButtons({ index, count, onRemove, onMove, what }: StepControls & { what: string }) {
  const button = "w-11 h-11 lg:w-9 lg:h-9 rounded-lg border border-bd bg-sf grid place-items-center cursor-pointer disabled:opacity-30";
  return (
    <span className="flex items-center gap-2 ml-auto">
      <button type="button" disabled={index === 0} onClick={() => onMove(index - 1)} aria-label={`Move ${what} up`} className={`${button} hover:bg-sf2`}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>
      </button>
      <button type="button" disabled={index === count - 1} onClick={() => onMove(index + 2)} aria-label={`Move ${what} down`} className={`${button} hover:bg-sf2`}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <button type="button" onClick={onRemove} aria-label={`Remove ${what}`} className={`${button} hover:bg-rds hover:text-rd`}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    </span>
  );
}

/** A converter joins two steps: a compact pill on the line, with no step number. */
function ConverterConnector({ step, ...controls }: { step: Extract<Step, { kind: "converter" }> } & StepControls) {
  const conv = getConverter(step.converterId);
  if (!conv) return null;
  return (
    <div
      draggable
      onDragStart={(e) => e.dataTransfer.setData(DRAG_MIME, JSON.stringify({ kind: "move", uid: step.uid }))}
      className="self-start max-w-full ml-1 rounded-3xl bg-cvs p-1.5 flex flex-col gap-1 cursor-grab"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pl-1">
        <ConverterMark />
        <ConversionLabel c={conv} />
        <span className="text-xs text-mu">Converter, with {conv.tool}</span>
        {conv.loss && <LossTag />}
        <MoveButtons {...controls} what={`${stepName(step)} converter`} />
      </div>
      {conv.loss && <span className="text-sm text-or pl-11 pr-3 pb-1.5">{conv.loss}</span>}
      {conv.note && <span className="text-sm text-mu pl-11 pr-3 pb-1.5">{conv.note}</span>}
    </div>
  );
}

function ToolCard({
  step,
  number,
  passedOn,
  onOutput,
  settings,
  onSetting,
  ...controls
}: {
  step: Extract<Step, { kind: "tool" }>;
  number: number;
  passedOn: string;
  onOutput: (o: string) => void;
  settings: Setting[];
  onSetting: (id: string, value: string) => void;
} & StepControls) {
  const tool = getTool(step.toolId);
  const own = settings.filter((s) => !s.shared);
  const fromInput = settings.filter((s) => s.shared);
  return (
    <div
      draggable
      onDragStart={(e) => e.dataTransfer.setData(DRAG_MIME, JSON.stringify({ kind: "move", uid: step.uid }))}
      className="bg-sf border border-bd rounded-2xl p-4 flex flex-col gap-2 cursor-grab"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono w-7 h-7 rounded-lg grid place-items-center bg-acs text-ac text-sm">{number}</span>
        <span className="font-semibold">
          {tool ? <Link className="hover:text-ac" href={`/tools/${tool.id}`}>{tool.name}</Link> : stepName(step)}
        </span>
        <MoveButtons {...controls} what={stepName(step)} />
      </div>
      {tool && <span className="text-sm text-mu">{tool.summary}</span>}
      {tool?.extraInputs && tool.extraInputs.length > 0 && (
        <span className="text-xs text-mu">Also needs: {tool.extraInputs.map((x) => x.label).join(", ")}</span>
      )}
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Arrow />
        {tool?.reportOnly ? (
          <>
            Writes
            {tool.outputs.map((o) => (
              <FormatChip key={o} id={o} link={false} />
            ))}
          </>
        ) : tool && passableOutputs(tool).length > 1 ? (
          <label className="flex items-center gap-2">
            Passes on
            <select value={stepOutput(step)} onChange={(e) => onOutput(e.target.value)} className="h-9 px-2 rounded-lg border border-bd bg-sf text-tx">
              {passableOutputs(tool).map((o) => (
                <option key={o} value={o}>{formatName(o)}</option>
              ))}
            </select>
          </label>
        ) : (
          <FormatChip id={stepOutput(step)} link={false} />
        )}
      </div>
      {tool?.reportOnly && (
        <span className="text-xs text-mu">Only reads your data: the {formatName(passedOn)} continues unchanged to the next step.</span>
      )}
      {fromInput.length > 0 && (
        <span className="text-xs text-mu">Follows your choice in Input data: {fromInput.map((s) => s.label).join(", ")}</span>
      )}
      {own.length > 0 && <StepSettings settings={own} values={step.settings} toolName={stepName(step)} onChange={onSetting} />}
    </div>
  );
}

function RunDialog({ onClose, onDownload }: { onClose: () => void; onDownload: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="run-title" className="m-auto max-w-md w-[calc(100%-2rem)] rounded-2xl border border-bd bg-sf text-tx p-6 backdrop:bg-black/50">
      <h2 id="run-title" className="font-display text-xl font-semibold m-0 mb-2">Cloud execution is coming soon</h2>
      <p className="m-0 mb-4 text-mu">
        Running analyses on PipeOmics servers is not available yet. Your pipeline is valid: you can download it as a shell script and run it on your own
        machine or cluster today.
      </p>
      <div className="flex flex-wrap gap-2 justify-end">
        <button type="button" onClick={onClose} className="min-h-11 px-4 rounded-xl border border-bd cursor-pointer hover:bg-sf2">
          Close
        </button>
        <button
          type="button"
          onClick={() => {
            onDownload();
            onClose();
          }}
          className="min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold cursor-pointer"
        >
          Download script
        </button>
      </div>
    </dialog>
  );
}
