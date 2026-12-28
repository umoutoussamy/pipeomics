"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { joinable, JOIN_LIMIT, JOINS, listStep, ruleOf, type JoinRule } from "@/lib/joins";
import type { Join, Line, Pipeline } from "@/lib/pipeline";
import { firstChoice, type JoinChoice } from "@/lib/pipeline-edits";
import type { ListKind } from "@/lib/types";
import { FormatChip } from "../ui";
import { SettingField } from "./SettingField";

export function JoinIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d="M5 4c0 7 7 6 7 11M19 4c0 7-7 6-7 11M12 15v6" />
    </svg>
  );
}

const COUNT = ["", "One", "Two", "Three", "Four", "Five", "Six"];

/** The rules that differ for this number of branches, from the safest to the widest. */
function rulesFor(count: number, kind: ListKind): { rule: JoinRule; title: string; help: string }[] {
  return [
    { rule: "all", title: count === 2 ? "Found by both" : `Found by all ${count}`, help: `The safest list. It misses more ${kind}.` },
    ...(count > 2 ? [{ rule: "two" as const, title: "Found by at least 2", help: "A compromise between the other two." }] : []),
    { rule: "one", title: "Found by at least 1", help: `Misses the fewest ${kind}. It lets in more false ones.` },
  ];
}

const option = "grid grid-cols-[20px_minmax(0,1fr)] gap-x-2.5 rounded-xl border border-bd px-3 py-2.5 text-sm has-checked:border-ac has-checked:bg-acs";

interface FieldsProps {
  pipeline: Pipeline;
  /** The line that splits into the branches. */
  line: Line;
  labels: string[];
  names: string[];
  choice: JoinChoice;
  onChange: (choice: Partial<JoinChoice>) => void;
}

/** Which branches to join, and what to keep of them. */
function JoinFields({ pipeline, line, labels, names, choice, onChange }: FieldsProps) {
  const { kind } = joinable(pipeline, line);
  return (
    <>
      <fieldset className="border-0 m-0 p-0 min-w-0 flex flex-col gap-2">
        <legend className="p-0 mb-2 text-sm font-semibold">Which branches?</legend>
        {(line.branches ?? []).map((b, i) => {
          const checked = choice.from.includes(b.uid);
          const list = listStep(pipeline, b);
          const usable = list?.kind === kind;
          const last = checked && usable && choice.from.length <= 2;
          return (
            <label key={b.uid} className={`${option} ${usable || checked ? "cursor-pointer" : ""}`}>
              <input
                type="checkbox"
                checked={checked}
                disabled={(!usable && !checked) || last}
                onChange={() => onChange({ from: (line.branches ?? []).map((x) => x.uid).filter((uid) => (uid === b.uid ? !checked : choice.from.includes(uid))) })}
                className="size-4.5 mt-px accent-ac"
              />
              <span>
                <span className="font-semibold"><span className="font-mono text-ac">{labels[i]}</span> {names[i]}</span>
                {usable && list.method !== names[i] && <span className="text-mu">: the {JOINS[kind].noun} of {list.method}</span>}
                {!usable && <span className="block text-mu">{list ? `Gives ${JOINS[list.kind].noun}, not ${JOINS[kind].noun}.` : "Gives nothing to join. It stays on its own."}</span>}
              </span>
            </label>
          );
        })}
      </fieldset>
      {kind !== "bins" && <RuleFields kind={kind} choice={choice} onChange={onChange} />}
    </>
  );
}

/** What a gene or a protein needs to be kept. */
function RuleFields({ kind, choice, onChange }: Pick<FieldsProps, "choice" | "onChange"> & { kind: ListKind }) {
  const id = useId();
  const rule = ruleOf(choice);
  return (
    <>
      <fieldset className="border-0 m-0 p-0 min-w-0 flex flex-col gap-2">
        <legend className="p-0 mb-2 text-sm font-semibold">Which {kind} to keep?</legend>
        {rulesFor(choice.from.length, kind).map((r) => (
          <label key={r.rule} className={`${option} cursor-pointer`}>
            <input type="radio" name={id} checked={r.rule === rule} onChange={() => onChange({ keep: r.rule })} className="size-4.5 mt-px accent-ac" />
            <span>
              <span className="font-semibold">{r.title}</span>
              <span className="block text-mu">{r.help}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <SettingField setting={JOIN_LIMIT} values={{ [JOIN_LIMIT.id]: choice.maxP }} onChange={(maxP) => onChange({ maxP })} />
    </>
  );
}

type PlaceProps = Omit<FieldsProps, "choice" | "onChange">;

/** Below branches that give the same kind of list: the offer to join them, then the choices to make. */
export function JoinOffer({ onJoin, ...place }: PlaceProps & { onJoin: (choice: JoinChoice) => void }) {
  const [draft, setDraft] = useState<JoinChoice | null>(null);
  const { kind, branches } = joinable(place.pipeline, place.line);
  if (branches.length < 2) return null;
  // The branches can change while the choices are open.
  const from = draft?.from.filter((uid) => branches.includes(uid)) ?? [];
  const choice = draft && from.length > 1 ? { ...draft, from } : firstChoice(branches);
  return (
    <section aria-label="Join branches" className="mt-4 rounded-2xl border border-ac bg-sf p-4 flex flex-col gap-3">
      <div>
        <h2 className="m-0 font-display text-lg font-semibold">{draft ? "Join branches" : `${COUNT[branches.length]} branches ${kind === "bins" ? "rebuild the genomes" : `give a list of ${kind}`}`}</h2>
        {!draft && <p className="m-0 mt-1 text-sm text-mu">{kind === "bins" ? "Join them to keep the best version of each genome." : `Join them to see which ${kind} the methods agree on.`}</p>}
      </div>
      {draft && <JoinFields {...place} choice={choice} onChange={(c) => setDraft({ ...choice, ...c })} />}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => (draft ? onJoin(choice) : setDraft(choice))}
          className="min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold cursor-pointer inline-flex items-center gap-2"
        >
          <JoinIcon size={18} /> {draft ? `Join ${choice.from.length} branches` : "Join branches"}
        </button>
        {draft && <button type="button" onClick={() => setDraft(null)} className="min-h-11 px-4 rounded-xl border border-bd font-medium cursor-pointer hover:bg-sf2">Cancel</button>}
      </div>
    </section>
  );
}

/** The step where the branches come together. */
export function JoinCard({ join, number, problem, onChange, onSeparate, ...place }: PlaceProps & { join: Join; number: string; problem?: string; onChange: (choice: Partial<JoinChoice>) => void; onSeparate: () => void }) {
  const { kind } = joinable(place.pipeline, place.line);
  const { name, outputs } = JOINS[kind];
  return (
    <section id={`line-${join.uid}`} tabIndex={-1} aria-label={name} className="scroll-mt-4 outline-none rounded-2xl border-2 border-ac bg-sf p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono min-w-7 h-7 rounded-lg px-1.5 grid place-items-center bg-acs text-ac text-sm">{number}</span>
        <h2 className="m-0 flex-1 basis-32 text-base font-semibold">{name}</h2>
        <button type="button" onClick={onSeparate} className="min-h-11 lg:min-h-8 text-sm text-ac underline underline-offset-2 cursor-pointer">Separate again</button>
      </div>
      {problem && <p role="alert" className="m-0 rounded-xl bg-rds text-rd p-3 text-sm">{problem}</p>}
      <JoinFields {...place} choice={join} onChange={onChange} />
      <div className="flex flex-wrap items-center gap-2 text-sm text-mu">
        Gives {outputs.map((f) => <FormatChip key={f} id={f} on link={false} />)}
      </div>
      {kind === "bins" ? (
        <p className="m-0 text-sm text-mu">
          Each program rebuilds some genomes better than the others. <Link className="link" href="/tools/dastool">DAS Tool</Link> scores them all on the genes that every bacterium or archaeon has once, and keeps the best version of each one. The table
          says to which genome each contig goes. The genomes are also written as FASTA files, with their scores. Genomes that are too incomplete are left out.
        </p>
      ) : <p className="m-0 text-sm text-mu">
        The table lists the {kind}, how many methods found each one, and the result of every method. The figure shows the overlap. The methods must also agree on the direction, up or down.
      </p>}
      {kind === "genes" && <JoinExample rule={ruleOf(join)} two={join.from.length === 2} />}
    </section>
  );
}

/**
 * What the comparison gave on simulated counts: 6 samples, 6,000 genes, 500 of them changed, adjusted p below 0.05.
 * The three tests and the comparison were run for real (2026-12-28).
 */
const EXAMPLE = {
  three: { title: "DESeq2, edgeR and limma", kept: { all: [88, 1], two: [115, 7], one: [164, 20] } },
  two: { title: "DESeq2 and edgeR", kept: { all: [115, 6], two: [115, 6], one: [164, 20] } },
};
const VENN = {
  three: { height: 282, r: 74, circles: [[118, 106], [202, 106], [160, 178]], counts: [["62", 86, 84, 1], ["0", 234, 84, 1], ["0", 160, 222, 1], ["32", 160, 76, 2], ["0", 112, 152, 2], ["1", 208, 152, 2], ["89", 160, 132, 3]], names: [["DESeq2", 70, 24], ["edgeR", 250, 24], ["limma", 160, 274]] },
  two: { height: 200, r: 78, circles: [[114, 112], [206, 112]], counts: [["62", 74, 117, 1], ["1", 246, 117, 1], ["121", 160, 117, 2]], names: [["DESeq2", 84, 24], ["edgeR", 236, 24]] },
} as const;

function JoinExample({ rule, two }: { rule: JoinRule; two: boolean }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const which = two ? "two" : "three";
  const { title, kept } = EXAMPLE[which];
  const { height, r, circles, counts, names } = VENN[which];
  const needed = rule === "all" ? circles.length : rule === "two" ? 2 : 1;
  const circle = (i: number, props: React.SVGProps<SVGCircleElement>) => <circle key={i} cx={circles[i][0]} cy={circles[i][1]} r={r} {...props} />;
  const clip = (i: number) => `url(#${id}${i})`;
  const pairs = circles.length === 3 ? [[0, 1], [0, 2], [1, 2]] : [[0, 1]];
  const total = kept[rule][0] + kept[rule][1];
  return (
    <div className="flex flex-col items-start gap-3">
      <button type="button" aria-expanded={open} aria-controls={`${id}-example`} onClick={() => setOpen(!open)} className="min-h-11 lg:min-h-9 px-3 rounded-lg border border-bd text-sm font-medium cursor-pointer hover:bg-sf2">
        {open ? "Hide the example" : "See an example"}
      </button>
      {open && (
        <div id={`${id}-example`} className="self-stretch rounded-xl bg-sf2 p-3.5 flex flex-col gap-3 text-sm">
          <p className="m-0"><span className="font-semibold">{title}, on simulated counts.</span> 6 samples, and 500 of the 6,000 genes really changed. These are not your data.</p>
          <div className="grid gap-x-6 gap-y-3 items-center @min-[560px]:grid-cols-2">
            <svg viewBox={`0 0 320 ${height}`} role="img" aria-label={`Overlap of ${title}: the rule keeps ${total} genes`} className="w-full max-w-80 mx-auto">
              <defs>{circles.map((_, i) => <clipPath key={i} id={`${id}${i}`}>{circle(i, {})}</clipPath>)}</defs>
              {circles.map((_, i) => circle(i, { className: needed === 1 ? "fill-ac" : "fill-sf" }))}
              {needed === 2 && pairs.map(([a, b]) => <g key={`${a}${b}`} clipPath={clip(a)}>{circle(b, { className: "fill-ac" })}</g>)}
              {needed === 3 && <g clipPath={clip(0)}><g clipPath={clip(1)}>{circle(2, { className: "fill-ac" })}</g></g>}
              {circles.map((_, i) => circle(i, { fill: "none", className: "stroke-mu", strokeWidth: 1.5 }))}
              {counts.map(([n, x, y, by]) => <text key={`${x} ${y}`} x={x} y={y} textAnchor="middle" className={`text-[15px] font-bold ${by >= needed ? "fill-sf" : "fill-tx"}`}>{n}</text>)}
              {names.map(([n, x, y]) => <text key={n} x={x} y={y} textAnchor="middle" className="text-sm font-semibold fill-mu">{n}</text>)}
            </svg>
            <ul className="list-none m-0 p-0 flex flex-col gap-1.5">
              {rulesFor(circles.length, "genes").map((x) => {
                const [right, wrong] = kept[x.rule];
                const widest = kept.one[0] + kept.one[1];
                return (
                  <li key={x.rule} className={`rounded-lg border px-2.5 py-2 ${x.rule === rule ? "border-ac bg-acs" : "border-transparent"}`}>
                    <span className="font-semibold">{x.title}</span>
                    <span aria-hidden="true" className="flex h-4 my-1 rounded overflow-hidden bg-sf">
                      <span className="bg-ac" style={{ width: `${(right / widest) * 100}%` }} />
                      <span className="bg-or" style={{ width: `${(wrong / widest) * 100}%` }} />
                    </span>
                    {right} true, <span className="font-semibold text-or">{wrong} false</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="m-0 text-mu">With your own data, nobody knows which genes are false. That is why the rule matters.</p>
        </div>
      )}
    </div>
  );
}
