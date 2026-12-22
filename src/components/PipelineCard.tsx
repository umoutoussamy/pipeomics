import Link from "next/link";
import { getTool, formatName } from "@/lib/catalog";
import type { PipelineTemplate } from "@/lib/types";
import { Arrow, FormatChip } from "./ui";

export function templateOutput(t: PipelineTemplate): string {
  // Each tool passes on its main (first) output by default.
  const last = getTool(t.steps[t.steps.length - 1]);
  return last?.outputs[0] ?? t.input;
}

export function PipelineCard({ t, showSummary = false }: { t: PipelineTemplate; showSummary?: boolean }) {
  const out = templateOutput(t);
  return (
    <Link
      href={`/pipelines/${t.id}`}
      className="bg-sf border border-bd rounded-2xl p-5 text-tx flex flex-col gap-3 hover:border-ac transition-colors"
    >
      <span className="text-xs font-semibold text-mu uppercase tracking-wider">{t.dataType}</span>
      <span className="font-display text-lg font-semibold">{t.name}</span>
      {showSummary && <span className="text-mu text-sm">{t.summary}</span>}
      <span className="flex items-center gap-2" aria-label={`${formatName(t.input)} to ${formatName(out)}`}>
        <FormatChip id={t.input} link={false} />
        <Arrow />
        <FormatChip id={out} on link={false} />
      </span>
      <span className="font-mono text-xs text-mu">{t.steps.map((s) => getTool(s)?.name ?? s).join(" → ")}</span>
    </Link>
  );
}
