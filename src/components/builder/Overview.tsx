"use client";

import { Fragment, useEffect, useRef } from "react";
import { joinable, JOINS, listStep } from "@/lib/joins";
import { lineId, TRUNK } from "@/lib/pipeline-edits";
import { stepName, type Analysis, type Line, type Pipeline, type Step } from "@/lib/pipeline";
import { ConverterIcon } from "../converter";
import { Arrow, FormatChip } from "../ui";
import { JoinIcon } from "./JoinView";
import css from "./Overview.module.css";

interface OverviewProps {
  pipeline: Pipeline;
  analysis: Analysis;
  numbers: Map<string, string>;
  /** Goes to a line of the pipeline, below. */
  onOpen: (line: string) => void;
}

/** The whole pipeline at a glance: what all the branches share, and where they start. */
export function Overview({ pipeline, analysis, numbers, onOpen }: OverviewProps) {
  const map = useRef<HTMLDivElement>(null);

  // The lines join boxes whose size depends on the text, so they are drawn once the boxes are in place.
  useEffect(() => {
    const top = map.current;
    const frame = top?.parentElement;
    if (!top || !frame) return;
    const draw = () => drawWires(top, frame);
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [pipeline, analysis]);

  const box = (line: Line, step: Step, list = false) => (
    <button
      type="button"
      data-list={list || undefined}
      onClick={() => onOpen(lineId(line))}
      className={`${css.box} ${step.kind === "converter" ? css.converter : ""} ${analysis.links.get(step.uid)?.status === "ok" ? "" : css.wrong}`}
    >
      {step.kind === "converter" ? <ConverterIcon /> : <span className="font-mono text-xs font-bold text-ac">{numbers.get(step.uid)}</span>}
      <span>{stepName(step)}</span>
    </button>
  );

  const via = (line: Line) => (
    <span data-via className={css.via}>{line.steps.length > 0 && <FormatChip id={analysis.lines.get(lineId(line))!.end} link={false} />}</span>
  );

  /** The results at the end of a line. */
  const results = (id: string) => {
    const formats = analysis.resultsByLine.find((r) => r.branch === id && !r.onTheWay)?.formats ?? [];
    return formats.length > 0 && (
      <span className="flex items-center gap-1.5">
        <Arrow />
        {formats.map((f) => <FormatChip key={f} id={f} on link={false} />)}
      </span>
    );
  };

  const join = ({ join, ...line }: Line) => join && (
    <div data-join className={css.join}>
      <div className={css.steps}>
        <button type="button" onClick={() => onOpen(join.uid)} className={`${css.box} ${css.joined} ${analysis.joinProblems.has(join.uid) ? css.wrong : ""}`}>
          <span className="font-mono text-xs font-bold text-ac">{numbers.get(join.uid)}</span> <span>{JOINS[joinable(pipeline, line).kind].name}</span> <span className="text-ac"><JoinIcon /></span>
        </button>
        {join.steps.map((s) => (
          <Fragment key={s.uid}><Arrow />{box(join, s)}</Fragment>
        ))}
        {results(join.uid)}
      </div>
    </div>
  );

  const lanes = (line: Line) => (
    <><div data-lanes className={css.lanes}>
      {line.branches?.map((b) => {
        const { label, name } = analysis.lines.get(b.uid)!;
        const list = line.join?.from.includes(b.uid) ? listStep(pipeline, b)?.step : undefined;
        return (
          <div key={b.uid} data-lane className={css.lane}>
            <div data-own className={css.own}>
              <span data-title className="block mb-1.5 text-[13px] font-semibold"><span className="font-mono text-ac">{label}</span> {name}</span>
              <div className={css.steps}>
                {b.steps.map((s, i) => (
                  <Fragment key={s.uid}>
                    {i > 0 && <Arrow />}
                    {box(b, s, s === list)}
                  </Fragment>
                ))}
                {b.steps.length === 0 && !b.branches && (
                  <button type="button" onClick={() => onOpen(b.uid)} className={`${css.box} ${css.wrong} border-dashed`}>Choose a tool</button>
                )}
                {results(b.uid)}
              </div>
            </div>
            {b.branches && <>{via(b)}{lanes(b)}</>}
          </div>
        );
      })}
    </div>
    {join(line)}</>
  );

  return (
    <section aria-label="Overview" className="bg-sf border border-bd rounded-2xl p-4 mb-3 flex flex-col gap-2.5">
      <span className="text-xs font-semibold text-mu uppercase tracking-wider">Overview</span>
      <div className="overflow-x-auto p-0.5">
        <div ref={map} className={css.map}>
          <svg className={css.wires} aria-hidden="true">
            <path data-wires />
            <path data-dots strokeWidth="8" strokeLinecap="round" />
          </svg>
          <div data-own className={`${css.own} ${css.start}`}>
            <span className="block mb-1.5 text-[13px] text-mu">{pipeline.steps.length ? "Shared steps, run once" : "Starting point"}</span>
            <div className={css.steps}>
              <button type="button" onClick={() => onOpen(TRUNK)} className={`${css.box} justify-between`}>
                <span className="font-medium text-mu">Your data</span> <FormatChip id={pipeline.input} link={false} />
              </button>
              {pipeline.steps.map((s) => (
                <Fragment key={s.uid}><Arrow />{box(pipeline, s)}</Fragment>
              ))}
            </div>
          </div>
          {via(pipeline)}
          {lanes(pipeline)}
        </div>
      </div>
    </section>
  );
}

const child = (e: Element, name: string) => e.querySelector<HTMLElement>(`:scope > [data-${name}]`);

function drawWires(top: HTMLElement, frame: HTMLElement) {
  top.classList.remove(css.low);
  const low = frame.clientWidth < 520 || frame.scrollWidth > frame.clientWidth + 1;
  top.classList.toggle(css.low, low);
  const origin = top.getBoundingClientRect();
  let wires = "";
  let dots = "";
  for (const from of [top, ...top.querySelectorAll<HTMLElement>("[data-lane]")]) {
    wires += joinWires(from, origin, low);
    const lanes = child(from, "lanes");
    const own = child(from, "own");
    const via = child(from, "via");
    if (!lanes || !own || !via) continue;
    // From the last step before the split. A branch that splits at once has none: from its name.
    const last = ([...own.querySelectorAll("button")].at(-1) ?? own.querySelector("[data-title]") ?? own).getBoundingClientRect();
    const x = low ? last.left - origin.left + 16 : last.right - origin.left;
    const y = low ? last.bottom - origin.top : (last.top + last.bottom) / 2 - origin.top;
    const turn = lanes.getBoundingClientRect().left - origin.left - 22;
    via.style.left = low ? `${x + 10}px` : "";
    via.style.top = `${low ? y + 18 : y - 11}px`;
    dots += `M${x} ${y}h0`;
    for (const lane of lanes.children) {
      const to = (lane.querySelector("button") ?? lane).getBoundingClientRect();
      const [tx, ty] = [to.left - origin.left - 3, (to.top + to.bottom) / 2 - origin.top];
      wires += `M${x} ${y}${low ? "" : `H${turn}`}V${ty}H${tx}m-6 -5l6 5l-6 5`;
    }
  }
  top.querySelector("[data-wires]")?.setAttribute("d", wires);
  top.querySelector("[data-dots]")?.setAttribute("d", dots);
}

/** From the list of each joined branch to the step that compares them. The other branches keep to themselves. */
function joinWires(from: HTMLElement, origin: DOMRect, low: boolean): string {
  const lanes = child(from, "lanes");
  const goal = child(from, "join")?.querySelector("button")?.getBoundingClientRect();
  if (!lanes || !goal) return "";
  const rail = low ? lanes.getBoundingClientRect().right - origin.left - 8 : goal.left - origin.left - 22;
  const end = low
    ? `V${(goal.top + goal.bottom) / 2 - origin.top}H${goal.right - origin.left + 3}m6 -5l-6 5l6 5`
    : `V${(goal.top + goal.bottom) / 2 - origin.top}H${goal.left - origin.left - 3}m-6 -5l6 5l-6 5`;
  return [...lanes.children]
    .map((lane) => {
      const list = child(lane, "own")?.querySelector<HTMLElement>("[data-list]");
      if (!list) return "";
      const box = list.getBoundingClientRect();
      if (low) return `M${box.right - origin.left} ${(box.top + box.bottom) / 2 - origin.top}H${rail}${end}`;
      // A list that another step also reads leaves from below, so that it is not taken for the result of that step.
      const result = child(lane, "lanes") || list.parentElement?.querySelector("[data-list] ~ button") ? null : list.parentElement?.lastElementChild?.getBoundingClientRect();
      return result
        ? `M${result.right - origin.left + 4} ${(result.top + result.bottom) / 2 - origin.top}H${rail}${end}`
        : `M${(box.left + box.right) / 2 - origin.left} ${box.bottom - origin.top}v8H${rail}${end}`;
    })
    .join("");
}
