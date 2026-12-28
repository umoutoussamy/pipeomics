"use client";

import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import { formatName, getConverter, getTool } from "@/lib/catalog";
import { flowAt, passableOutputs, stepName, stepNeeds, stepOutput, stepSettings, type Analysis, type Branch, type Join, type Line, type Link as PipeLink, type Pipeline, type Step } from "@/lib/pipeline";
import { canAddBranch, canSplit, lineId, pathTo, TRUNK, type JoinChoice } from "@/lib/pipeline-edits";
import type { Converter, Setting, ToolInput } from "@/lib/types";
import { ConversionLabel, ConverterIcon, ConverterMark, LossTag } from "../converter";
import { Arrow, FormatChip } from "../ui";
import { AddStep } from "./AddStep";
import { JoinCard, JoinOffer } from "./JoinView";
import { DRAG_MIME, type DragPayload } from "./drag";
import { StepSettings } from "./SettingField";

/** What the builder shows, for every line. */
interface View {
  pipeline: Pipeline;
  analysis: Analysis;
  numbers: Map<string, string>;
  /** The line that receives the tools of the list. */
  active: string;
  /** The branch shown, by line, where there is no room for all of them. */
  tabs: Record<string, string>;
  picking: string | null;
}

/** `id` names a line, `index` a position in it. */
export interface LineActions {
  choose: (id: string) => void;
  openPicker: (id: string) => void;
  closePicker: () => void;
  addTool: (toolId: string, id: string, index?: number) => void;
  fix: (id: string, index: number, path: Converter[]) => void;
  drop: (id: string, index: number, payload: DragPayload) => void;
  move: (id: string, uid: string, index: number) => void;
  remove: (step: Step) => void;
  output: (uid: string, output: string) => void;
  setting: (uid: string, setting: string, value: string) => void;
  split: (id: string, index: number) => void;
  addBranch: (id: string) => void;
  removeBranch: (uid: string) => void;
  rename: (uid: string, name: string) => void;
  join: (id: string, choice: JoinChoice) => void;
  joinChoice: (uid: string, choice: Partial<JoinChoice>) => void;
  separate: (id: string) => void;
}

interface LineProps {
  view: View;
  actions: LineActions;
}

export function SplitIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d="M12 3v6M12 9c0 5-7 4-7 11M12 9c0 5 7 4 7 11" />
    </svg>
  );
}

/** The steps of a line, then its branches or the place to add the next tool. After a join, the line already has a result without any step. */
export function LineView({ line, depth, view, actions, joined }: LineProps & { line: Line; depth: number; joined?: boolean }) {
  const { pipeline, analysis, numbers } = view;
  const id = lineId(line);
  const end = line.steps.length;
  const results = analysis.resultsByLine.find((r) => (r.branch ?? TRUNK) === id)?.formats ?? [];
  const splitAt = (index: number) =>
    canSplit(pipeline, line, index) && (
      <button type="button" onClick={() => actions.split(id, index)} className="ml-auto min-h-11 lg:min-h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-mu cursor-pointer hover:bg-acs hover:text-ac">
        <SplitIcon /> Split here
      </button>
    );

  return (
    <div id={depth === 0 ? "line-" : undefined} tabIndex={depth === 0 ? -1 : undefined} className="flex flex-col min-w-0 outline-none">
      {line.steps.map((step, i) => {
        const controls = {
          index: i,
          count: end,
          compact: depth > 0,
          onRemove: () => actions.remove(step),
          onMove: (to: number) => actions.move(id, step.uid, to),
        };
        return (
          <Fragment key={step.uid}>
            <DropZone onDrop={(payload) => actions.drop(id, i, payload)} />
            <LinkView
              link={analysis.links.get(step.uid)!}
              besideConverter={step.kind === "converter" || line.steps[i - 1]?.kind === "converter"}
              inBranch={depth > 0}
              onFix={(path) => actions.fix(id, i, path)}
            >
              {splitAt(i)}
            </LinkView>
            {step.kind === "converter" ? (
              <ConverterConnector step={step} {...controls} />
            ) : (
              <ToolCard
                step={step}
                number={numbers.get(step.uid)!}
                passedOn={analysis.passedOn.get(step.uid)!}
                onOutput={(o) => actions.output(step.uid, o)}
                needs={stepNeeds(pipeline, step)}
                settings={stepSettings(pipeline, step).map((s) => s.setting)}
                onSetting={(setting, value) => actions.setting(step.uid, setting, value)}
                {...controls}
              />
            )}
          </Fragment>
        );
      })}

      {end > 0 && <DropZone onDrop={(payload) => actions.drop(id, end, payload)} />}
      {line.branches ? (
        <Branches line={line} branches={line.branches} depth={depth} view={view} actions={actions} />
      ) : end === 0 && !joined ? (
        <div className={depth === 0 ? "mt-3" : "mt-2"}>
          <DropZone onDrop={(payload) => actions.drop(id, 0, payload)}>
            <Picker line={line} view={view} actions={actions} />
          </DropZone>
          {depth === 0 && <div className="flex mt-2 text-[13px]">{splitAt(0)}</div>}
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2 text-sm text-mu pl-2 min-h-9">
            {depth === 0 ? "Final result:" : "Result:"}
            {results.map((f) => (
              <FormatChip key={f} id={f} on link={false} />
            ))}
            {splitAt(end)}
          </div>
          {view.picking === id ? (
            <div className="mt-2"><Picker line={line} view={view} actions={actions} onClose={actions.closePicker} /></div>
          ) : (
            <button id={`add-${id}`} type="button" onClick={() => actions.openPicker(id)} className="mt-2 min-h-11 rounded-xl border border-dashed border-mu text-sm font-medium text-mu cursor-pointer hover:border-ac hover:text-ac">
              + Add a tool
            </button>
          )}
        </>
      )}
    </div>
  );
}

function Picker({ line, view: { pipeline }, actions, onClose }: LineProps & { line: Line; onClose?: () => void }) {
  const id = lineId(line);
  const flow = useMemo(() => flowAt(pipeline, line, line.steps.length), [pipeline, line]);
  // A new branch is there to do something else than the ones beside it.
  const skip = useMemo(() => {
    const beside = line.steps.length ? [] : (pathTo(pipeline, id).at(-2)?.branches ?? []).flatMap((b) => b.steps.slice(0, 1));
    return [...line.steps, ...beside].flatMap((s) => (s.kind === "tool" ? [s.toolId] : []));
  }, [pipeline, line, id]);
  return (
    <AddStep pipeline={pipeline} flow={flow} first={line.steps.length === 0} skip={skip} inputId={`find-${id}`} onAdd={(toolId) => actions.addTool(toolId, id)} onClose={onClose} />
  );
}

/** Side by side where there is room for them. Otherwise, and inside another branch, one at a time. */
function Branches({ line, branches, depth, view, actions }: LineProps & { line: Line; branches: Branch[]; depth: number }) {
  const { lines } = view.analysis;
  const id = lineId(line);
  const shown = branches.find((b) => b.uid === view.tabs[id])?.uid ?? branches[0].uid;
  const columns = depth === 0;
  return (
    <>
      {line.steps.length > 0 && (
        <div className="flex items-center gap-2 pl-6 pb-2 text-xs text-mu"><FormatChip id={lines.get(id)!.end} link={false} /></div>
      )}
      <div className={`flex flex-wrap items-center gap-x-2.5 px-3.5 py-2 rounded-xl bg-acs text-[13px] text-mu ${line.steps.length ? "" : "mt-3"}`}>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ac"><SplitIcon size={16} /> {branches.length} branches</span>
        {depth === 0 && <span>{line.steps.length ? "Everything above runs once." : "All start from your data."}</span>}
        {canAddBranch(line) && (
          <button type="button" onClick={() => actions.addBranch(id)} className="ml-auto min-h-11 lg:min-h-8 text-ac font-semibold cursor-pointer hover:underline">Add a branch</button>
        )}
      </div>
      <div role="group" aria-label="Branch to show" className={`flex flex-wrap gap-1.5 mt-2.5 ${columns ? "@min-[560px]:hidden" : ""}`}>
        {branches.map((b) => {
          const { label, name, ready } = lines.get(b.uid)!;
          return (
            <button
              key={b.uid}
              type="button"
              aria-pressed={b.uid === shown}
              onClick={() => actions.choose(b.uid)}
              className={`min-h-11 lg:min-h-10 px-2.5 py-1 rounded-lg border inline-flex items-center gap-2 text-left text-[13px] font-semibold cursor-pointer ${b.uid === shown ? "border-ac bg-acs" : "border-bd bg-sf"}`}
            >
              <span className="font-mono text-sm font-bold text-ac">{label}</span>
              {name}
              {!ready && <span className="w-2 h-2 shrink-0 rounded-full bg-rd"><span className="sr-only">needs attention</span></span>}
            </button>
          );
        })}
      </div>
      <div className={columns ? "@min-[560px]:grid @min-[560px]:grid-flow-col @min-[560px]:auto-cols-[minmax(212px,1fr)] @min-[560px]:overflow-x-auto @min-[560px]:-mx-1.5 @min-[560px]:pb-1.5" : ""}>
        {branches.map((b, i) => (
          <div key={b.uid} className={`min-w-0 flex-col ${b.uid === shown ? "flex" : `hidden ${columns ? "@min-[560px]:flex" : ""}`} ${columns ? "@min-[560px]:px-1.5" : ""}`}>
            {columns && (
              <span aria-hidden="true" className="hidden @min-[560px]:block relative h-6 -mx-1.5">
                <span className={`absolute top-2.5 h-0.5 bg-mu/50 ${i === 0 ? "left-1/2" : "left-0"} ${i === branches.length - 1 ? "right-1/2" : "right-0"}`} />
                <span className="absolute top-2.5 bottom-0 left-1/2 w-0.5 -translate-x-1/2 bg-mu/50" />
              </span>
            )}
            <BranchView branch={b} depth={depth + 1} view={view} actions={actions} />
          </div>
        ))}
      </div>
      <JoinView line={line} join={line.join} depth={depth} view={view} actions={actions} />
    </>
  );
}

/** Below the branches: the offer to join them, or the step where they come together and what follows it. */
function JoinView({ line, join, depth, view, actions }: LineProps & { line: Line; join?: Join; depth: number }) {
  const { pipeline, analysis, numbers } = view;
  const id = lineId(line);
  const branches = (line.branches ?? []).map((b) => analysis.lines.get(b.uid)!);
  const place = { pipeline, line, labels: branches.map((b) => b.label), names: branches.map((b) => b.name) };
  if (!join) return <JoinOffer {...place} onJoin={(choice) => actions.join(id, choice)} />;
  return (
    <div className="flex flex-col min-w-0">
      <span aria-hidden="true" className="self-center w-0.5 h-6 bg-ac" />
      <JoinCard
        {...place}
        join={join}
        number={numbers.get(join.uid)!}
        problem={analysis.joinProblems.get(join.uid)}
        onChange={(choice) => actions.joinChoice(join.uid, choice)}
        onSeparate={() => actions.separate(id)}
      />
      {view.active === join.uid && <span className="pl-2.5 pt-1 text-[13px] font-semibold text-ac">New tools go here</span>}
      <LineView line={join} depth={depth + 1} view={view} actions={actions} joined />
    </div>
  );
}

function BranchView({ branch, depth, view, actions }: LineProps & { branch: Branch; depth: number }) {
  const { label, name } = view.analysis.lines.get(branch.uid)!;
  const active = view.active === branch.uid;
  return (
    <section id={`line-${branch.uid}`} tabIndex={-1} aria-label={`Branch ${label}: ${name}`} className="scroll-mt-4 flex flex-col min-w-0 mt-2 outline-none">
      <div onClick={() => actions.choose(branch.uid)} className={`flex items-center gap-1.5 rounded-xl border-2 pl-2 pr-1 py-1 cursor-pointer ${active ? "border-ac bg-acs" : "border-transparent bg-sf2"}`}>
        <span className="font-mono text-sm font-bold text-ac">{label}</span>
        <input
          value={branch.name ?? ""}
          maxLength={60}
          placeholder={name}
          autoComplete="off"
          aria-label={`Name of branch ${label}`}
          onFocus={() => active || actions.choose(branch.uid)}
          onChange={(e) => actions.rename(branch.uid, e.target.value)}
          className="flex-1 w-0 min-w-0 min-h-9 bg-transparent rounded-md px-1 text-sm font-semibold placeholder:text-tx placeholder:opacity-100"
        />
        <button type="button" onClick={(e) => { e.stopPropagation(); actions.removeBranch(branch.uid); }} aria-label={`Remove branch ${label}`} className="w-11 h-11 lg:w-8 lg:h-8 rounded-lg grid place-items-center text-mu cursor-pointer hover:bg-rds hover:text-rd">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      {active && <span className="pl-2.5 pt-1 text-[13px] font-semibold text-ac">New tools go here</span>}
      <LineView line={branch} depth={depth} view={view} actions={actions} />
    </section>
  );
}

/** A place where a step can be dropped: a gap in the line, or the block that asks for a tool. */
function DropZone({ onDrop, children }: { onDrop: (payload: DragPayload) => void; children?: React.ReactNode }) {
  const [over, setOver] = useState(false);
  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const raw = e.dataTransfer.getData(DRAG_MIME);
        if (raw) onDrop(JSON.parse(raw) as DragPayload);
      }}
      className={`rounded-2xl transition-all ${children ? (over ? "bg-acs" : "") : over ? "h-12 my-1 border-2 border-dashed border-ac bg-acs" : "h-3"}`}
    >
      {children ?? (!over && <span aria-hidden="true" className="block w-px h-full ml-6 bg-bd" />)}
    </div>
  );
}

function LinkView({ link, besideConverter, inBranch, onFix, children }: { link: PipeLink; besideConverter: boolean; inBranch: boolean; onFix: (path: Converter[]) => void; children?: React.ReactNode }) {
  if (link.status === "ok") {
    // A converter already names both formats, so the line alone is enough next to it.
    return (
      <div className="flex items-center gap-2 pl-6 text-xs text-mu">
        <span aria-hidden="true" className="w-px self-stretch min-h-5 bg-bd" />
        {!besideConverter && (
          <span className="flex items-center gap-2 py-1.5">
            <FormatChip id={link.format} link={false} /> {!inBranch && "compatible"}
          </span>
        )}
        {children}
      </div>
    );
  }
  if (link.status === "convert") {
    const label = link.path.map((c) => `${formatName(c.from)} → ${formatName(c.to)}`).join(", then ");
    return (
      <div className={`my-1.5 rounded-xl p-3 text-sm flex flex-wrap items-center gap-3 ${link.lossy ? "bg-ors text-or" : "bg-cvs text-cv"}`}>
        <ConverterIcon size={18} />
        <span className="flex-1 basis-40">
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
  /** Inside a branch, the space is limited. */
  compact: boolean;
  onRemove: () => void;
  onMove: (to: number) => void;
}

function MoveButtons({ index, count, onRemove, onMove, compact, what }: StepControls & { what: string }) {
  const button = `w-11 h-11 ${compact ? "lg:w-8 lg:h-8" : "lg:w-9 lg:h-9"} rounded-lg border border-bd bg-sf grid place-items-center cursor-pointer disabled:opacity-30`;
  return (
    <span className={`flex items-center ml-auto ${compact ? "gap-1.5" : "gap-2"}`}>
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
        <ConversionLabel c={conv} wrap />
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
  needs,
  onOutput,
  settings,
  onSetting,
  ...controls
}: {
  step: Extract<Step, { kind: "tool" }>;
  number: string;
  passedOn: string;
  /** The files that the user gives, besides the data. */
  needs: ToolInput[];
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
      className={`bg-sf border border-bd rounded-2xl flex flex-col gap-2 cursor-grab ${controls.compact ? "p-3" : "p-4"}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono min-w-7 h-7 rounded-lg px-1.5 grid place-items-center bg-acs text-ac text-sm">{number}</span>
        <span className="font-semibold min-w-0 flex-1 basis-24 [overflow-wrap:anywhere]">
          {tool ? <Link className="hover:text-ac" href={`/tools/${tool.id}`}>{tool.name}</Link> : stepName(step)}
        </span>
        {!controls.compact && <MoveButtons {...controls} what={stepName(step)} />}
      </div>
      {tool && <span className={`text-sm text-mu ${controls.compact ? "@min-[560px]:hidden" : ""}`}>{tool.summary}</span>}
      {needs.length > 0 && <span className="text-xs text-mu">Also needs: {needs.map((x) => x.label).join(", ")}</span>}
      {needs.length < (tool?.extraInputs?.length ?? 0) && <span className="text-xs text-mu">The script aligns your reads to the contigs by itself.</span>}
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
          <label className="flex items-center gap-2 min-w-0">
            <span className={controls.compact ? "sr-only" : ""}>Passes on</span>
            <select value={stepOutput(step)} onChange={(e) => onOutput(e.target.value)} className="h-9 px-2 min-w-0 rounded-lg border border-bd bg-sf text-tx">
              {passableOutputs(tool).map((o) => (
                <option key={o} value={o}>{formatName(o)}</option>
              ))}
            </select>
          </label>
        ) : (
          <FormatChip id={stepOutput(step)} link={false} />
        )}
        {controls.compact && <MoveButtons {...controls} what={stepName(step)} />}
      </div>
      {tool?.reportOnly && (
        <span className="text-xs text-mu">Only reads your data: the {formatName(passedOn)} continues unchanged.</span>
      )}
      {fromInput.length > 0 && (
        <span className="text-xs text-mu">Follows your choice in Input data: {fromInput.map((s) => s.label).join(", ")}</span>
      )}
      {own.length > 0 && <StepSettings settings={own} values={step.settings} toolName={stepName(step)} onChange={onSetting} />}
    </div>
  );
}
