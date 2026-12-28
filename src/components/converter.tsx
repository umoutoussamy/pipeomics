import type { ReactNode } from "react";
import Link from "next/link";
import { formatName, getConverter, getTool } from "@/lib/catalog";
import { analyse, type Line, type Pipeline, type Step } from "@/lib/pipeline";
import type { Converter } from "@/lib/types";
import { Arrow, FormatChip } from "./ui";

/**
 * Everything that says "this is a converter, not a tool": violet, two opposite arrows, and a
 * rounded pill. A tool is a card with a teal number. The icon and the shape carry the meaning
 * without the colour.
 */
export function ConverterIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" />
    </svg>
  );
}

/** A block with a plug on each side: something the data goes through. */
export function ToolIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <rect x="6" y="5" width="12" height="14" rx="2.5" />
      <path d="M2 12h4M18 12h4" />
    </svg>
  );
}

/** The round violet marker placed in front of a conversion. */
export function ConverterMark() {
  return (
    <span className="w-7 h-7 rounded-full grid place-items-center bg-cv text-sf shrink-0">
      <ConverterIcon />
    </span>
  );
}

/** `wrap` lets a long name go to a second line, where the space beside it is limited. */
export function ConversionLabel({ c, linked = false, wrap = false }: { c: Converter; linked?: boolean; wrap?: boolean }) {
  const name = (id: string) =>
    linked ? <Link href={`/formats/${id}`} className="hover:underline">{formatName(id)}</Link> : formatName(id);
  return (
    <span className={`font-mono text-[13px] font-semibold text-cv ${wrap ? "" : "whitespace-nowrap"}`}>
      {name(c.from)} <span aria-hidden="true">→</span>
      <span className="sr-only">to</span> {name(c.to)}
    </span>
  );
}

export function LossTag() {
  return <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-ors text-or whitespace-nowrap">Loses information</span>;
}

/** What a pipeline does, in short: its input, its steps and its results. One line per branch. */
export function PipelineTrail({ pipeline }: { pipeline: Pipeline }) {
  const { lines, resultsByLine } = analyse(pipeline);
  const results = (id: string | null) => resultsByLine.find((r) => r.branch === id && !r.onTheWay)?.formats ?? [];
  const row = (line: Line, id: string | null, start: ReactNode) => (
    <span className="flex flex-wrap items-center gap-2">
      {start}
      {line.steps.length > 0 && <StepTrail steps={line.steps} />}
      {results(id).length > 0 && <Arrow />}
      {results(id).map((f) => <FormatChip key={f} id={f} on link={false} />)}
    </span>
  );
  const branches = (line: Line): ReactNode =>
    line.branches && (
      <span className="flex flex-col gap-2 border-l-2 border-bd pl-3">
        {line.branches.map((b) => (
          <span key={b.uid} className="flex flex-col gap-2">
            {row(b, b.uid, (
              <span className="font-semibold"><span className="font-mono text-ac">{lines.get(b.uid)?.label}</span> {lines.get(b.uid)?.name}</span>
            ))}
            {branches(b)}
          </span>
        ))}
      </span>
    );
  return (
    <span className="flex flex-col gap-2 text-sm">
      {row(pipeline, null, <><FormatChip id={pipeline.input} link={false} />{pipeline.steps.length > 0 && <Arrow />}</>)}
      {branches(pipeline)}
    </span>
  );
}

/** Steps on one line, with converters set apart from tools. */
function StepTrail({ steps }: { steps: Step[] }) {
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      {steps.map((s, i) => {
        const c = s.kind === "converter" ? getConverter(s.converterId) : undefined;
        return (
          <span key={s.uid} className="inline-flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true" className="text-mu text-xs">→</span>}
            {c ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cvs text-cv px-2 py-0.5" title={`Converter, with ${c.tool}`}>
                <ConverterIcon size={12} />
                <ConversionLabel c={c} />
              </span>
            ) : (
              <span className="text-sm font-medium">{s.kind === "tool" ? getTool(s.toolId)?.name ?? s.toolId : s.converterId}</span>
            )}
          </span>
        );
      })}
    </span>
  );
}
