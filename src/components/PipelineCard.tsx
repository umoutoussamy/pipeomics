import Link from "next/link";
import { getTool, formatName } from "@/lib/catalog";
import { templateOutputs } from "@/lib/templates";
import type { PipelineTemplate } from "@/lib/types";
import { Arrow, FormatChip } from "./ui";

export function PipelineCard({ t }: { t: PipelineTemplate }) {
  const outs = templateOutputs(t);
  return (
    <Link
      href={`/pipelines/${t.id}`}
      className="bg-sf border border-bd rounded-2xl p-5 text-tx flex flex-col gap-3 hover:border-ac transition-colors"
    >
      <span className="text-xs font-semibold text-mu uppercase tracking-wider">{t.dataType}</span>
      <span className="font-display text-lg font-semibold">{t.name}</span>
      <span className="flex flex-wrap items-center gap-2" aria-label={`${formatName(t.input)} to ${outs.map(formatName).join(", ")}`}>
        <FormatChip id={t.input} link={false} />
        <Arrow />
        {outs.map((f) => <FormatChip key={f} id={f} on link={false} />)}
      </span>
      <span className="font-mono text-xs text-mu">{[...t.steps.map((s) => getTool(s)?.name ?? s), ...(t.branches ? [`${t.branches.length} branches`] : [])].join(" → ")}</span>
    </Link>
  );
}
