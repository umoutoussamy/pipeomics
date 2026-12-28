"use client";

import { useRef, useState } from "react";
import { getTemplate, templates } from "@/lib/catalog";
import { answer, mentionsPatients, proteinPipeline, proteinQuestions, type Answer, type Reads } from "@/lib/assistant";
import { pipelineInfo, pipelineTopics, startingData } from "@/lib/data/pipeline-topics";
import { isPipelineReady } from "@/lib/data/pipeline-ready";
import { templateOutputs, templateNeeds, templateRows } from "@/lib/templates";
import type { PipelineTemplate } from "@/lib/types";
import { FormatChip } from "../ui";

const EXAMPLES = [
  "Which genes change between treated and control cells?",
  "I have a peptide sequence and I want to know what it does and its 3D shape",
  "Find the mutations in my mouse strain",
  "Which bacteria are in my gut samples?",
];

const main = "min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold cursor-pointer hover:opacity-90";
const secondary = "min-h-11 px-4 rounded-xl border border-bd font-medium cursor-pointer hover:bg-sf2";
const option = "w-full h-full min-h-11 rounded-xl border border-bd bg-sf px-3.5 py-2.5 text-left text-sm cursor-pointer hover:border-ac";
const title = "font-display text-xl font-semibold m-0";

/** One sentence in, a ready-made pipeline out. Nothing changes in the builder until the user accepts it. */
export function Assistant({ examples, onUse }: { examples: boolean; onUse: (t: PipelineTemplate) => void }) {
  const [sentence, setSentence] = useState("");
  /** The sentence that was answered, which can be edited since. */
  const [asked, setAsked] = useState("");
  const [reply, setReply] = useState<Answer | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  function ask(text: string) {
    setSentence(text);
    setAsked(text);
    setReply(text.trim() ? answer(text) : null);
  }

  function close() {
    setReply(null);
    field.current?.focus();
  }

  function use(t: PipelineTemplate) {
    setReply(null);
    setSentence("");
    onUse(t);
  }

  return (
    <section aria-label="Find a pipeline" className="bg-sf border border-bd rounded-2xl p-4 mb-4">
      <label htmlFor="assistant" className="font-display text-lg font-semibold leading-snug">What do you want to learn from your data?</label>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(sentence);
        }}
        className="mt-2 flex flex-col @min-[480px]:flex-row gap-2"
      >
        <textarea
          ref={field}
          id="assistant"
          rows={1}
          maxLength={500}
          value={sentence}
          placeholder="Describe it in one sentence"
          onChange={(e) => setSentence(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              ask(sentence);
            }
          }}
          className="flex-1 min-w-0 min-h-11 max-h-32 [field-sizing:content] resize-none rounded-xl border border-bd bg-bg px-3 py-2.5 text-base leading-snug"
        />
        <button type="submit" className={main}>Suggest a pipeline</button>
      </form>
      {examples && !reply && (
        <>
          <ul aria-label="Examples" className="list-none m-0 mt-2.5 p-0 flex flex-wrap gap-1.5">
            {EXAMPLES.map((e) => (
              <li key={e}>
                <button type="button" onClick={() => ask(e)} className="min-h-11 lg:min-h-9 px-3 py-1.5 rounded-lg border border-bd text-left text-[13px] cursor-pointer hover:border-ac hover:text-ac">{e}</button>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-2 text-[13px] text-mu">Your sentence stays in this browser: it is not sent anywhere.</p>
        </>
      )}
      <div role="status">
        {reply && (
          <div className="mt-4 pt-4 border-t border-bd flex flex-col gap-3.5">
            {mentionsPatients(asked) && (
              <p className="m-0 rounded-xl bg-ors text-or p-3 text-sm">
                <span className="font-semibold">Patient data cannot be used on PipeOmics.</span> It is for research use only, not for diagnosis.
              </p>
            )}
            <Reply key={asked} reply={reply} onReads={(reads) => setReply(answer(asked, reads))} onUnsure={() => setReply({ kind: "unsure" })} onUse={use} onClose={close} />
          </div>
        )}
      </div>
    </section>
  );
}

interface ReplyProps {
  reply: Answer;
  onReads: (reads: Reads) => void;
  onUnsure: () => void;
  onUse: (t: PipelineTemplate) => void;
  onClose: () => void;
}

function Reply({ reply, onReads, onUnsure, onUse, onClose }: ReplyProps) {
  if (reply.kind === "found") return <Found key={reply.id} ids={[reply.id, ...reply.others]} onUse={onUse} onClose={onClose} />;
  if (reply.kind === "protein") return <Protein initial={reply.keys} onUse={onUse} onClose={onClose} />;
  if (reply.kind === "unsure") return <Unsure onUse={onUse} onClose={onClose} />;
  if (reply.kind === "none") {
    return (
      <>
        <h2 className={title}>We have no tool for this</h2>
        <p className="m-0">PipeOmics reads sequences, genomes, expression tables and mass spectrometry data. None of its tools fits this request.</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={onUnsure} className={secondary}>See what we can do</button>
          <button type="button" onClick={onClose} className={secondary}>Close</button>
        </div>
      </>
    );
  }
  return (
    <>
      <h2 className={title}>Which reads do you have?</h2>
      <p className="m-0">The right tools depend on it.</p>
      <div className="grid gap-2 @min-[480px]:grid-cols-2">
        <button type="button" onClick={() => onReads("short")} className={option}>
          <span className="block font-semibold">Short reads</span>
          <span className="text-mu">Illumina, about 100 to 300 bases each</span>
        </button>
        <button type="button" onClick={() => onReads("long")} className={option}>
          <span className="block font-semibold">Long reads</span>
          <span className="text-mu">Nanopore or PacBio, thousands of bases each</span>
        </button>
      </div>
      <p className="m-0 text-sm text-mu">Not sure? Ask the platform that sequenced your sample, or look for the name of the machine in its report.</p>
    </>
  );
}

/** The closest pipeline, explained, and the others by name. */
function Found({ ids, onUse, onClose }: { ids: string[]; onUse: (t: PipelineTemplate) => void; onClose: () => void }) {
  const [id, setId] = useState(ids[0]);
  const t = getTemplate(id);
  if (!t) return null;
  return (
    <>
      <Plan t={t} kind="Ready-made pipeline" onUse={onUse} onClose={onClose} />
      {ids.length > 1 && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="text-mu">Other close pipelines:</span>
          {ids.filter((x) => x !== id).map((x) => (
            <button key={x} type="button" onClick={() => setId(x)} className="text-ac underline underline-offset-2 min-h-11 lg:min-h-8 text-left cursor-pointer">{getTemplate(x)?.name}</button>
          ))}
        </div>
      )}
    </>
  );
}

/** What the pipeline does, step by step, before it takes the place of the one in the builder. */
function Plan({ t, kind, note, onUse, onClose }: { t: PipelineTemplate; kind: string; note?: string; onUse: (t: PipelineTemplate) => void; onClose: () => void }) {
  const rows = templateRows(t);
  const needs = templateNeeds(t).map((x) => x.label);
  const untried = [...new Set(rows.flatMap((r) => r.tools))].filter((tool) => !isPipelineReady(tool.id));
  return (
    <>
      <div>
        <span className="inline-block rounded-md bg-acs text-ac px-2 py-0.5 text-[13px] font-semibold">{kind}</span>
        <h2 className={`${title} mt-2`}>{t.name}</h2>
        {t.summary && <p className="m-0 mt-1 text-mu">{t.summary}</p>}
      </div>
      {note && <p className="m-0 rounded-xl bg-ors text-or p-3 text-sm">{note}</p>}
      {untried.length > 0 && (
        <p className="m-0 rounded-xl bg-ors text-or p-3 text-sm">
          We have not run {untried.map((tool) => tool.name).join(", ")} ourselves yet: check {untried.length === 1 ? "its command" : "their commands"} before a real analysis.
        </p>
      )}
      {rows.map((r) => {
        if (r.joined) return <p key="join" className="m-0 text-sm font-semibold">Then, the branches join: {r.name.toLowerCase()}</p>;
        if (r.tools.length === 0) return null;
        return (
          <div key={r.label} className={r.label ? `border-l-2 border-bd pl-4 ${r.label.length > 1 ? "ml-7" : "ml-3"}` : undefined}>
            {r.label && <h3 className="m-0 mb-1 text-sm font-semibold"><span className="font-mono text-ac">{r.label}</span> {r.name}</h3>}
            <ol className="m-0 pl-6 list-decimal flex flex-col gap-1 text-sm" start={r.firstStep}>
              {r.tools.map((tool) => (
                <li key={tool.id}><span className="font-semibold">{tool.name}.</span> <span className="text-mu">{tool.summary}</span></li>
              ))}
            </ol>
          </div>
        );
      })}
      <dl className="m-0 grid gap-3 @min-[480px]:grid-cols-2 rounded-xl bg-bg p-3 text-sm">
        <div>
          <dt className="font-semibold">You give</dt>
          <dd className="m-0">{[startingData[t.input] ?? "", ...needs].filter(Boolean).join(", ")}{pipelineInfo[t.id]?.twoConditions && ". Samples from two conditions, at least two of each."}</dd>
        </div>
        <div>
          <dt className="font-semibold">You get</dt>
          <dd className="m-0 flex flex-wrap items-center gap-1.5">
            {pipelineInfo[t.id]?.youGet}
            {templateOutputs(t).map((f) => <FormatChip key={f} id={f} on link={false} />)}
          </dd>
        </div>
      </dl>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => onUse(t)} className={main}>Use this pipeline</button>
        <button type="button" onClick={onClose} className={secondary}>Not what I need</button>
      </div>
    </>
  );
}

function Protein({ initial, onUse, onClose }: { initial: string[]; onUse: (t: PipelineTemplate) => void; onClose: () => void }) {
  const [keys, setKeys] = useState(initial);
  const t = proteinPipeline(keys);
  return (
    <>
      <fieldset className="m-0 p-0 border-0 min-w-0 flex flex-col gap-3">
        <legend className={`${title} p-0`}>What do you want to know about it?</legend>
        <p className="m-0 mt-1">Each answer you tick becomes one branch, and they all run together.</p>
        <div className="grid gap-2 @min-[480px]:grid-cols-2">
          {proteinQuestions.map((q) => (
            <label key={q.key} className="min-h-11 rounded-xl border border-bd has-checked:border-ac has-checked:bg-acs px-3.5 py-2.5 flex items-center gap-2.5 text-sm font-semibold cursor-pointer">
              <input type="checkbox" checked={keys.includes(q.key)} onChange={(e) => setKeys(e.target.checked ? [...keys, q.key] : keys.filter((k) => k !== q.key))} className="size-4.5 shrink-0 accent-ac" />
              {q.label}
            </label>
          ))}
        </div>
      </fieldset>
      {t && (
        <Plan
          t={t}
          kind="Put together for your request"
          note={keys.includes("shape") ? "The predicted shape of a very short peptide is less reliable than that of a whole protein." : undefined}
          onUse={onUse}
          onClose={onClose}
        />
      )}
    </>
  );
}

/** Two choices instead of a sentence, among what the ready-made pipelines can do. */
function Unsure({ onUse, onClose }: { onUse: (t: PipelineTemplate) => void; onClose: () => void }) {
  const [start, setStart] = useState("");
  const [topic, setTopic] = useState("");
  const [id, setId] = useState("");
  const fits = templates.filter((t) => t.input === start && pipelineInfo[t.id]?.topic === topic);
  const chosen = fits.find((t) => t.id === id);
  const select = "mt-1 block w-full h-11 px-2 rounded-lg border border-bd bg-sf text-tx";
  return (
    <>
      <div>
        <h2 className={title}>Tell us two things</h2>
        <p className="m-0 mt-1">We will show the ready-made pipelines that fit.</p>
      </div>
      <div className="grid gap-3 @min-[480px]:grid-cols-2 text-sm">
        <label>
          What do you start from?
          <select value={start} onChange={(e) => setStart(e.target.value)} className={select}>
            <option value="">Choose…</option>
            {Object.entries(startingData).map(([format, name]) => <option key={format} value={format}>{name}</option>)}
          </select>
        </label>
        <label>
          What do you want to learn?
          <select value={topic} onChange={(e) => setTopic(e.target.value)} className={select}>
            <option value="">Choose…</option>
            {pipelineTopics.map((x) => <option key={x.id} value={x.id}>{x.summary.replace(/\.$/, "")}</option>)}
          </select>
        </label>
      </div>
      {start && topic && fits.length === 0 && (
        <p className="m-0 rounded-xl bg-ors text-or p-3 text-sm">We have no ready-made pipeline from this data to this question. You can still build your own with the tools in the list.</p>
      )}
      {fits.length > 0 && !chosen && (
        <ul className="list-none m-0 p-0 grid gap-2 @min-[480px]:grid-cols-2">
          {fits.map((t) => (
            <li key={t.id}>
              <button type="button" onClick={() => setId(t.id)} className={option}>
                <span className="block font-semibold">{t.name}</span>
                <span className="text-mu">You get: {pipelineInfo[t.id].youGet}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {chosen ? (
        <>
          <Plan t={chosen} kind="Ready-made pipeline" onUse={onUse} onClose={onClose} />
          {fits.length > 1 && <button type="button" onClick={() => setId("")} className="text-ac underline underline-offset-2 self-start min-h-11 lg:min-h-8 text-sm cursor-pointer">Back to the {fits.length} pipelines</button>}
        </>
      ) : (
        <button type="button" onClick={onClose} className={`${secondary} self-start`}>Close</button>
      )}
    </>
  );
}
