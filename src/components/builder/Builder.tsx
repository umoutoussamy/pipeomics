"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { converters, formats, formatName, getConverter, getTemplate, getTool, detectFormat, tools } from "@/lib/catalog";
import {
  analyse,
  converterStep,
  isLossy,
  newUid,
  stepName,
  stepOutput,
  toShellScript,
  toolStep,
  type Link as PipeLink,
  type Pipeline,
  type Step,
} from "@/lib/pipeline";
import { loadSaved, savePipeline } from "@/lib/storage";
import type { Converter } from "@/lib/types";
import { Arrow, FormatChip, ProBadge } from "../ui";
import { LossDialog, type LossRequest } from "./LossDialog";

type DragPayload = { kind: "tool"; id: string } | { kind: "converter"; id: string } | { kind: "move"; uid: string };

const DRAG_MIME = "application/x-pipeomics";

interface Initial {
  pipeline: Pipeline;
  name: string;
  savedId: string | null;
}

/** Starting state from the URL: a template, a saved pipeline, or a single tool. */
function initialState(params: URLSearchParams): Initial {
  const blank: Initial = { pipeline: { input: "fastq", steps: [] }, name: "Untitled pipeline", savedId: null };
  const templateId = params.get("template");
  const saved = params.get("saved");
  const add = params.get("add");
  if (templateId) {
    const t = getTemplate(templateId);
    if (t) return { pipeline: { input: t.input, steps: t.steps.map((id) => toolStep(id)) }, name: t.name, savedId: null };
  } else if (saved && typeof window !== "undefined") {
    const entry = loadSaved().find((p) => p.id === saved);
    if (entry) return { pipeline: entry.pipeline, name: entry.name, savedId: entry.id };
  } else if (add) {
    const tool = getTool(add);
    if (tool) return { ...blank, pipeline: { input: tool.inputs[0], steps: [toolStep(tool.id)] } };
  }
  return blank;
}

/** Remounts the builder when the URL changes (another template or saved pipeline). */
export function Builder() {
  const params = useSearchParams().toString();
  return <BuilderView key={params} query={params} />;
}

function BuilderView({ query }: { query: string }) {
  const [initial] = useState(() => initialState(new URLSearchParams(query)));
  const [pipeline, setPipeline] = useState<Pipeline>(initial.pipeline);
  const [name, setName] = useState(initial.name);
  const [savedId, setSavedId] = useState<string | null>(initial.savedId);
  const [fileName, setFileName] = useState<string | null>(null);
  const [lossRequest, setLossRequest] = useState<LossRequest | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [runOpen, setRunOpen] = useState(false);

  const analysis = useMemo(() => analyse(pipeline), [pipeline]);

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
    flash(`${getTool(toolId)?.name} added at step ${index + 1}.`);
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

  function save() {
    const id = savedId ?? newUid();
    savePipeline({ id, name, savedAt: new Date().toISOString(), pipeline });
    setSavedId(id);
    flash("Saved to your workspace (in this browser).");
  }

  function downloadScript() {
    const blob = new Blob([toShellScript(pipeline, name)], { type: "text/x-shellscript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name.replace(/[^\w-]+/g, "_").toLowerCase() || "pipeline"}.sh`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const issues = analysis.links.filter((l) => l.status !== "ok").length;

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-8 py-6 grid gap-6 lg:grid-cols-[280px_1fr_300px]">
      <Palette onAddTool={(id) => addTool(id)} onAddConverter={(id) => addConverter(id)} />

      <section aria-label="Pipeline" className="flex flex-col gap-0 min-w-0">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <label htmlFor="pipe-name" className="sr-only">Pipeline name</label>
          <input
            id="pipe-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="font-display text-2xl font-semibold bg-transparent border border-transparent hover:border-bd focus:border-bd rounded-lg px-2 py-1 flex-1 min-w-0"
          />
          <ProBadge />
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
            <label className="inline-flex items-center min-h-10 px-3 rounded-lg border border-dashed border-bd text-sm cursor-pointer hover:bg-sf2">
              <input type="file" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
              {fileName ? `File: ${fileName}` : "Choose a file to detect its format"}
            </label>
          </div>
          <span className="text-xs text-mu">Your file stays on your computer: only its name is read, to detect the format.</span>
        </div>

        <DropZone index={0} onDrop={onDrop} empty={pipeline.steps.length === 0} />

        {pipeline.steps.map((step, i) => (
          <div key={step.uid} className="flex flex-col">
            <LinkView link={analysis.links[i]} onFix={(path) => requestConverters(i, path)} />
            <StepCard
              step={step}
              index={i}
              count={pipeline.steps.length}
              onRemove={() => removeStep(step.uid)}
              onMove={(to) => moveStep(step.uid, to)}
              onOutput={(o) => setOutput(step.uid, o)}
            />
            <DropZone index={i + 1} onDrop={onDrop} />
          </div>
        ))}

        {pipeline.steps.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-mu pl-2">
            Final result: <FormatChip id={analysis.finalFormat} on />
          </div>
        )}
      </section>

      <aside aria-label="Pipeline status" className="flex flex-col gap-4">
        <div className="bg-sf border border-bd rounded-2xl p-4 flex flex-col gap-3 lg:sticky lg:top-4">
          <span className="font-display text-lg font-semibold">Status</span>
          {pipeline.steps.length === 0 ? (
            <p className="m-0 text-sm text-mu">Add tools from the list, or drag them into the pipeline.</p>
          ) : analysis.ready ? (
            <p className="m-0 text-sm text-ac font-medium">Every link is compatible.</p>
          ) : (
            <p className="m-0 text-sm text-rd font-medium">
              {issues} {issues === 1 ? "link needs" : "links need"} attention.
            </p>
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
            disabled={pipeline.steps.length === 0}
            onClick={downloadScript}
            className="min-h-11 rounded-xl border border-bd font-medium cursor-pointer hover:bg-sf2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Download as shell script
          </button>
          <button
            type="button"
            disabled={pipeline.steps.length === 0}
            onClick={save}
            className="min-h-11 rounded-xl border border-bd font-medium cursor-pointer hover:bg-sf2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Save to workspace
          </button>
          <button
            type="button"
            onClick={() => {
              setPipeline({ input: pipeline.input, steps: [] });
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
  );
}

function Palette({ onAddTool, onAddConverter }: { onAddTool: (id: string) => void; onAddConverter: (id: string) => void }) {
  const [tab, setTab] = useState<"tools" | "converters">("tools");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const toolList = tools
    .filter((t) => !needle || `${t.name} ${t.category} ${t.inputs.join(" ")} ${t.outputs.join(" ")}`.toLowerCase().includes(needle))
    .sort((a, b) => b.popularity - a.popularity);
  const convList = converters.filter((c) => !needle || `${c.from} ${c.to} ${c.tool}`.toLowerCase().includes(needle));

  return (
    <aside aria-label="Tools to add" className="flex flex-col gap-3 lg:max-h-[calc(100vh-120px)] lg:sticky lg:top-4">
      <div role="tablist" className="shrink-0 flex gap-1 bg-sf2 rounded-xl p-1">
        {(["tools", "converters"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`flex-1 min-h-9 rounded-lg text-sm font-medium cursor-pointer capitalize ${tab === t ? "bg-sf text-tx shadow-sm" : "text-mu"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <label htmlFor="pal-q" className="sr-only">Filter</label>
      <input id="pal-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter by name or format" className="shrink-0 h-10 px-3 rounded-xl border border-bd bg-sf" />
      <ul className="list-none m-0 p-0 flex flex-col gap-2 overflow-y-auto pr-1 max-h-72 lg:max-h-none">
        {tab === "tools"
          ? toolList.map((t) => (
              <li
                key={t.id}
                draggable
                onDragStart={(e) => e.dataTransfer.setData(DRAG_MIME, JSON.stringify({ kind: "tool", id: t.id }))}
                className="bg-sf border border-bd rounded-xl p-3 flex flex-col gap-1.5 cursor-grab"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm">{t.name}</span>
                  <button type="button" onClick={() => onAddTool(t.id)} aria-label={`Add ${t.name}`} className="min-h-8 px-2.5 rounded-lg border border-bd text-xs font-medium cursor-pointer hover:bg-sf2">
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
                className="bg-sf border border-bd rounded-xl p-3 flex flex-col gap-1.5 cursor-grab"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm">
                    {formatName(c.from)} → {formatName(c.to)}
                  </span>
                  <button type="button" onClick={() => onAddConverter(c.id)} aria-label={`Add ${formatName(c.from)} to ${formatName(c.to)} converter`} className="min-h-8 px-2.5 rounded-lg border border-bd text-xs font-medium cursor-pointer hover:bg-sf2">
                    Add
                  </button>
                </div>
                <span className="text-xs text-mu">
                  {c.tool} · {c.loss ? <span className="text-or font-medium">loses information</span> : "lossless"}
                </span>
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
      {empty && "Drop a tool here, or use Add in the list"}
    </div>
  );
}

function LinkView({ link, onFix }: { link: PipeLink; onFix: (path: Converter[]) => void }) {
  if (link.status === "ok") {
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
      <div className={`my-1.5 rounded-xl p-3 text-sm flex flex-wrap items-center gap-3 ${link.lossy ? "bg-ors text-or" : "bg-acs text-ac"}`}>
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

function StepCard({
  step,
  index,
  count,
  onRemove,
  onMove,
  onOutput,
}: {
  step: Step;
  index: number;
  count: number;
  onRemove: () => void;
  onMove: (to: number) => void;
  onOutput: (o: string) => void;
}) {
  const tool = step.kind === "tool" ? getTool(step.toolId) : undefined;
  const conv = step.kind === "converter" ? getConverter(step.converterId) : undefined;
  const lossy = isLossy(step);
  return (
    <div
      draggable
      onDragStart={(e) => e.dataTransfer.setData(DRAG_MIME, JSON.stringify({ kind: "move", uid: step.uid }))}
      className={`bg-sf border rounded-2xl p-4 flex flex-col gap-2 cursor-grab ${lossy ? "border-or" : "border-bd"}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono w-7 h-7 rounded-lg grid place-items-center bg-acs text-ac text-sm">{index + 1}</span>
        <span className="font-semibold">
          {tool ? <Link className="hover:text-ac" href={`/tools/${tool.id}`}>{tool.name}</Link> : stepName(step)}
        </span>
        {conv && <span className="text-xs text-mu">converter · {conv.tool}</span>}
        {lossy && <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-ors text-or">Information lost</span>}
        <span className="flex-1" />
        <button type="button" disabled={index === 0} onClick={() => onMove(index - 1)} aria-label="Move up" className="w-9 h-9 rounded-lg border border-bd grid place-items-center cursor-pointer hover:bg-sf2 disabled:opacity-30">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>
        </button>
        <button type="button" disabled={index === count - 1} onClick={() => onMove(index + 2)} aria-label="Move down" className="w-9 h-9 rounded-lg border border-bd grid place-items-center cursor-pointer hover:bg-sf2 disabled:opacity-30">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </button>
        <button type="button" onClick={onRemove} aria-label="Remove step" className="w-9 h-9 rounded-lg border border-bd grid place-items-center cursor-pointer hover:bg-rds hover:text-rd">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      {tool && <span className="text-sm text-mu">{tool.summary}</span>}
      {conv?.loss && <span className="text-sm text-or">{conv.loss}</span>}
      {conv?.note && <span className="text-sm text-mu">{conv.note}</span>}
      {tool?.extraInputs && tool.extraInputs.length > 0 && (
        <span className="text-xs text-mu">Also needs: {tool.extraInputs.map((x) => x.label).join(", ")}</span>
      )}
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Arrow />
        {tool && tool.outputs.length > 1 ? (
          <label className="flex items-center gap-2">
            Passes on
            <select value={stepOutput(step)} onChange={(e) => onOutput(e.target.value)} className="h-9 px-2 rounded-lg border border-bd bg-sf text-tx">
              {tool.outputs.map((o) => (
                <option key={o} value={o}>{formatName(o)}</option>
              ))}
            </select>
          </label>
        ) : (
          <FormatChip id={stepOutput(step)} link={false} />
        )}
      </div>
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
