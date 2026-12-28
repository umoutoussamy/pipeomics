"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { converters, formats, formatName, getConverter, getTemplate, getTool, detectFormat, tools } from "@/lib/catalog";
import {
  allSteps,
  analyse,
  comparesSamples,
  converterStep,
  flowAt,
  linkTo,
  newUid,
  sampleSheetExample,
  settingProblems,
  sharedSettings,
  sheetHelp,
  stepName,
  stepNumbers,
  templatePipeline,
  toolStep,
  toShellScript,
  usesControl,
  type Pipeline,
  type Step,
} from "@/lib/pipeline";
import { addBranch, findLine, insertSteps, joinBranches, lineId, moveStep, pathTo, removeBranch, removeStep, renameBranch, separateBranches, splitLine, TRUNK, updateJoin, updateStep } from "@/lib/pipeline-edits";
import { JOIN_NAME } from "@/lib/joins";
import { savePipelineAction } from "@/lib/actions";
import { loadSaved, savePipeline, type SavedPipeline } from "@/lib/storage";
import type { Converter, PipelineTemplate } from "@/lib/types";
import { ConversionLabel, ConverterIcon, ConverterMark, ToolIcon } from "../converter";
import { FormatChip } from "../ui";
import { LossDialog, type LossRequest } from "./LossDialog";
import { Assistant } from "./Assistant";
import { LineView, type LineActions } from "./LineView";
import { Overview } from "./Overview";
import { SettingField } from "./SettingField";
import { DRAG_MIME } from "./drag";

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
    if (t) return { pipeline: templatePipeline(t), name: t.name, savedId: null };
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

/** A short message, with the state to go back to when it tells of a change. */
interface Notice {
  text: string;
  before?: { pipeline: Pipeline; chosen: string; name: string; savedId: string | null };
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
  const [notice, setNotice] = useState<Notice | null>(null);
  /** The line that receives the tools of the list, when it still exists. */
  const [chosen, setChosen] = useState(TRUNK);
  /** The branch shown, by line, where there is no room for all of them. */
  const [tabs, setTabs] = useState<Record<string, string>>({});
  /** The line whose search is open. */
  const [picking, setPicking] = useState<string | null>(null);
  const afterRender = useRef<{ focus?: string; show?: string } | null>(null);
  const [runOpen, setRunOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveProblem, setSaveProblem] = useState<{ text: string; signIn?: boolean } | null>(null);

  const analysis = useMemo(() => analyse(pipeline), [pipeline]);
  const shared = useMemo(() => sharedSettings(pipeline), [pipeline]);
  const problems = useMemo(() => settingProblems(pipeline), [pipeline]);
  const numbers = useMemo(() => stepNumbers(pipeline), [pipeline]);
  const steps = allSteps(pipeline);
  const toolCount = steps.filter((s) => s.kind === "tool").length;
  const converterCount = steps.length - toolCount;
  const branched = !!pipeline.branches;
  const active = analysis.lines.has(chosen) ? chosen : TRUNK;
  const activeLine = analysis.lines.get(active)!;
  const isJoin = (id: string) => pathTo(pipeline, id).some((l) => "from" in l);
  const target = isJoin(active) ? "the compared lists" : activeLine.label ? `branch ${activeLine.label}, ${activeLine.name}` : "the shared steps";

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), notice.before ? 8000 : 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  // What a change adds can be out of sight, and the button that was pressed can be gone.
  useEffect(() => {
    const next = afterRender.current;
    if (!next) return;
    afterRender.current = null;
    if (next.show) document.getElementById(`line-${next.show}`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
    if (next.focus) document.getElementById(next.focus)?.focus({ preventScroll: !!next.show });
  });

  function flash(text: string) {
    setNotice({ text });
  }

  /** Changes the pipeline. With a message, the change can be undone. */
  function change(next: Pipeline, text?: string) {
    setPipeline(next);
    setNotice(text ? { text, before: { pipeline, chosen: active, name, savedId } } : null);
  }

  function undo() {
    if (!notice?.before) return;
    setPipeline(notice.before.pipeline);
    setChosen(notice.before.chosen);
    setName(notice.before.name);
    setSavedId(notice.before.savedId);
    setNotice(null);
  }

  /** Starts again from a ready-made pipeline. The one on screen comes back with Undo, and its saved copy is not touched. */
  function replaceWith(t: PipelineTemplate) {
    change(templatePipeline(t), `“${t.name}” is in the builder.`);
    setName(t.name);
    setSavedId(null);
    setChosen(TRUNK);
    setPicking(null);
    afterRender.current = { focus: "pipeline-top" };
  }

  /** Makes a line the one that receives the tools, and shows it. */
  function choose(id: string, p = pipeline) {
    setChosen(id);
    // The steps after a join are always in sight: they have no tab.
    const path = pathTo(p, id).filter((l) => !("from" in l)).map(lineId);
    setTabs((t) => ({ ...t, ...Object.fromEntries(path.slice(1).map((uid, i) => [path[i], uid])) }));
  }

  function insert(id: string, index: number, added: Step[]) {
    const step = added[added.length - 1];
    const converted = added.slice(0, -1).map(stepName);
    const place = analysis.lines.get(id)!;
    change(
      insertSteps(pipeline, id, index, added),
      `${stepName(step)} added${isJoin(id) ? " after the comparison" : place.label ? ` to branch ${place.label}` : ""}${converted.length ? `, with a converter: ${converted.join(", then ")}` : ""}.`,
    );
    choose(id);
    setPicking(null);
    afterRender.current = { focus: `add-${id}` };
  }

  /** Asks first when one of the converters loses information. */
  function withConsent(path: Converter[], go: (converted: Step[]) => void) {
    if (path.some((c) => c.loss)) setLossRequest({ converters: path, onConfirm: () => go(path.map((c) => converterStep(c, true))) });
    else go(path.map((c) => converterStep(c)));
  }

  /** A tool that cannot read the data as it is brings its converters along. */
  function addTool(toolId: string, id = active, index?: number) {
    const line = findLine(pipeline, id);
    if (!line) return;
    const at = index ?? line.steps.length;
    const step = toolStep(toolId);
    const link = linkTo(pipeline, step, flowAt(pipeline, line, at));
    withConsent(link.status === "convert" ? link.path : [], (converted) => insert(id, at, [...converted, step]));
  }

  function addConverter(converterId: string, id = active, index?: number) {
    const c = getConverter(converterId);
    const line = findLine(pipeline, id);
    if (c && line) withConsent([c], (converted) => insert(id, index ?? line.steps.length, converted));
  }

  const actions: LineActions = {
    choose,
    openPicker: (id) => {
      choose(id);
      setPicking(id);
      afterRender.current = { focus: `find-${id}` };
    },
    closePicker: () => {
      afterRender.current = { focus: `add-${picking}` };
      setPicking(null);
    },
    addTool,
    fix: (id, index, path) =>
      withConsent(path, (converted) => change(insertSteps(pipeline, id, index, converted), converted.length > 1 ? "Converters inserted." : "Converter inserted.")),
    drop: (id, index, payload) => {
      if (payload.kind === "tool") addTool(payload.id, id, index);
      else if (payload.kind === "converter") addConverter(payload.id, id, index);
      else change(moveStep(pipeline, payload.uid, id, index));
    },
    move: (id, uid, index) => change(moveStep(pipeline, uid, id, index)),
    remove: (step) => change(removeStep(pipeline, step.uid), `${stepName(step)} removed.`),
    output: (uid, output) => change(updateStep(pipeline, uid, (s) => ({ ...s, output }))),
    setting: (uid, setting, value) => change(updateStep(pipeline, uid, (s) => ({ ...s, settings: { ...s.settings, [setting]: value } }))),
    split: (id, index) => {
      const { pipeline: next, added } = splitLine(pipeline, id, index);
      change(next, "The analysis splits here. Choose a tool for the new branch.");
      choose(added, next);
      setPicking(null);
      afterRender.current = { focus: `find-${added}`, show: added };
    },
    addBranch: (id) => {
      const { pipeline: next, added } = addBranch(pipeline, id);
      change(next, "New branch added. Choose a tool for it.");
      choose(added, next);
      afterRender.current = { focus: `find-${added}`, show: added };
    },
    removeBranch: (uid) => {
      const parent = lineId(pathTo(pipeline, uid).at(-2)!);
      change(removeBranch(pipeline, uid), `Branch ${analysis.lines.get(uid)!.label} removed.`);
      setChosen(parent);
      afterRender.current = { focus: `line-${parent}` };
    },
    rename: (uid, value) => change(renameBranch(pipeline, uid, value)),
    join: (id, choice) => {
      const { pipeline: next, added } = joinBranches(pipeline, id, choice);
      change(next, `${choice.from.length} branches joined.`);
      setChosen(added);
      setPicking(null);
      afterRender.current = { focus: `line-${added}`, show: added };
    },
    joinChoice: (uid, choice) => change(updateJoin(pipeline, uid, choice)),
    separate: (id) => {
      change(separateBranches(pipeline, id), "The branches are separate again.");
      setChosen(id);
      afterRender.current = { focus: `line-${id}` };
    },
  };

  function goTo(id: string) {
    choose(id);
    afterRender.current = { show: id, focus: `line-${id}` };
  }

  function onFile(file: File | undefined) {
    if (!file) return;
    setFileName(file.name);
    const f = detectFormat(file.name);
    if (f) {
      change({ ...pipeline, input: f.id }, `Detected ${f.name} from the file name.`);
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

  const issues = [...analysis.links.values()].filter((l) => l.status !== "ok").length;
  const toFix = issues + analysis.emptyBranches + analysis.joinProblems.size;

  return (
    <>
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 pt-4 lg:py-6 grid gap-6 sm:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[280px_minmax(0,1fr)_300px]">
        <Palette
          open={adding}
          target={branched ? target : null}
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

        <section aria-label="Pipeline" className="@container flex flex-col gap-0 min-w-0">
          <Assistant examples={steps.length === 0 && !branched} onUse={replaceWith} />

          <div id="pipeline-top" tabIndex={-1} className="scroll-mt-4 outline-none flex flex-wrap items-center gap-3 mb-4">
            <label htmlFor="pipe-name" className="sr-only">Pipeline name</label>
            <input
              id="pipe-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="font-display text-lg lg:text-2xl font-semibold bg-transparent border border-transparent hover:border-bd focus:border-bd rounded-lg px-2 py-1 flex-1 min-w-0"
            />
          </div>

          {branched && <Overview pipeline={pipeline} analysis={analysis} numbers={numbers} onOpen={goTo} />}

          <div className="bg-sf border border-bd rounded-2xl p-4 flex flex-col gap-3">
            <span className="text-xs font-semibold text-mu uppercase tracking-wider">Input data</span>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-sm">
                Format
                <select
                  value={pipeline.input}
                  onChange={(e) => change({ ...pipeline, input: e.target.value })}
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
                    onChange={(e) => change({ ...pipeline, paired: e.target.value === "paired" })}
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
                onChange={(value) => change({ ...pipeline, settings: { ...pipeline.settings, [s.id]: value } })}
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

          <LineView line={pipeline} depth={0} view={{ pipeline, analysis, numbers, active, tabs, picking }} actions={actions} />
        </section>

        <aside id="pipeline-status" aria-label="Pipeline status" className="scroll-mt-4 flex flex-col gap-4">
          <div className="bg-sf border border-bd rounded-2xl p-4 flex flex-col gap-3 sm:sticky sm:top-4 sm:max-lg:max-h-[calc(100dvh-6rem)] sm:max-lg:overflow-y-auto">
            <span className="font-display text-lg font-semibold">Status</span>
            {steps.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className="inline-flex items-center gap-1.5 text-ac">
                  <ToolIcon /> {toolCount} {toolCount === 1 ? "tool" : "tools"}
                </span>
                <span className="inline-flex items-center gap-1.5 text-cv">
                  <ConverterIcon /> {converterCount} {converterCount === 1 ? "converter" : "converters"}
                </span>
              </div>
            )}
            {steps.length === 0 && !branched ? (
              <p className="m-0 text-sm text-mu">Add tools from the list, drag them into the pipeline, or describe what you want to learn.</p>
            ) : analysis.ready ? (
              <p className="m-0 text-sm text-ac font-medium">Every link is compatible.</p>
            ) : (
              <>
                {issues > 0 && (
                  <p className="m-0 text-sm text-rd font-medium">
                    {issues} {issues === 1 ? "link needs" : "links need"} attention.
                  </p>
                )}
                {analysis.emptyBranches > 0 && (
                  <p className="m-0 text-sm text-rd font-medium">
                    {analysis.emptyBranches === 1
                      ? "One branch is empty: add a tool to it, or remove it."
                      : `${analysis.emptyBranches} branches are empty: add a tool to each, or remove them.`}
                  </p>
                )}
                {[...analysis.joinProblems].map(([uid, problem]) => (
                  <p key={uid} className="m-0 text-sm text-rd"><span className="font-medium">{JOIN_NAME}:</span> {problem}</p>
                ))}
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
            {branched && analysis.resultsByLine.length > 0 && (
              <div className="flex flex-col gap-1 text-sm">
                <span className="font-semibold">
                  {analysis.resultsByLine.length} {analysis.resultsByLine.length === 1 ? "result" : "results"} from one run
                </span>
                {analysis.resultsByLine.map((r) => (
                  <button
                    key={r.branch ?? TRUNK}
                    type="button"
                    onClick={() => goTo(r.branch ?? TRUNK)}
                    className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-1 text-left px-2 py-1.5 min-h-11 rounded-lg border border-bd cursor-pointer hover:border-ac"
                  >
                    <span className="font-mono font-bold text-ac">{r.branch && isJoin(r.branch) ? numbers.get(r.branch) : r.label || "–"}</span>
                    <span>{r.name}{r.onTheWay && r.label && ", before it splits"}</span>
                    <span className="col-start-2 flex flex-wrap gap-1">
                      {r.formats.map((f) => (
                        <FormatChip key={f} id={f} link={false} />
                      ))}
                    </span>
                  </button>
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
              disabled={steps.length === 0 || problems.length > 0}
              onClick={downloadScript}
              className="min-h-11 rounded-xl border border-bd font-medium cursor-pointer hover:bg-sf2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Download as shell script
            </button>
            <button
              type="button"
              disabled={steps.length === 0 || saving}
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
                change({ ...pipeline, steps: [], branches: undefined, join: undefined }, "The pipeline is empty again.");
                setSavedId(null);
                setName("Untitled pipeline");
              }}
              className="text-sm text-mu underline cursor-pointer self-start"
            >
              Start over
            </button>
          </div>
        </aside>

        {lossRequest && <LossDialog request={lossRequest} onClose={() => setLossRequest(null)} />}
        {runOpen && <RunDialog onClose={() => setRunOpen(false)} onDownload={downloadScript} />}
      </div>

      {/* Small screens: the tools open from here, over the pipeline. */}
      <div className="mt-6 lg:hidden sticky bottom-0 z-30 bg-sf border-t border-bd px-4 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] flex items-center gap-2">
        <a href="#pipeline-status" className="flex-1 min-w-0 min-h-11 flex flex-col justify-center text-sm leading-tight">
          <span className="font-semibold">
            {toolCount} {toolCount === 1 ? "tool" : "tools"}
            {branched && `, ${analysis.resultsByLine.length} ${analysis.resultsByLine.length === 1 ? "result" : "results"}`}
          </span>
          <span className={steps.length > 0 && !analysis.ready ? "text-rd" : "text-mu"}>
            {steps.length === 0 ? "Empty pipeline" : analysis.ready ? "Every link is compatible" : toFix > 0 ? `${toFix} to fix` : "A setting is missing"}
          </span>
        </a>
        <button type="button" onClick={() => setAdding(true)} className="min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold cursor-pointer">
          Add a tool
        </button>
      </div>

      <div role="status" className="fixed z-40 inset-x-4 bottom-[calc(76px+env(safe-area-inset-bottom))] lg:bottom-6 flex justify-center pointer-events-none">
        {notice && (
          <div className="pointer-events-auto flex items-center gap-4 rounded-xl bg-tx text-bg px-4 py-2 text-sm shadow-lg">
            {notice.text}
            {notice.before && (
              <button type="button" onClick={undo} className="min-h-11 lg:min-h-8 font-semibold underline underline-offset-2 cursor-pointer">Undo</button>
            )}
          </div>
        )}
      </div>
    </>
  );
}

function Palette({ open, target, onClose, onAddTool, onAddConverter }: { open: boolean; target: string | null; onClose: () => void; onAddTool: (id: string) => void; onAddConverter: (id: string) => void }) {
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
      {target && <p className="m-0 shrink-0 rounded-lg bg-acs text-ac px-3 py-2 text-[13px] font-semibold">Adding to {target}</p>}
      <label htmlFor="pal-q" className="sr-only">Filter</label>
      <input id="pal-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter by name or format" className="shrink-0 h-10 px-3 rounded-xl border border-bd bg-sf" />
      <p className="m-0 text-xs text-mu shrink-0">
        {tab === "tools" ? "Tools analyse your data. Each one is a step of the pipeline." : "Converters only change the file format, between two tools. Adding a tool brings the one it needs."}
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
