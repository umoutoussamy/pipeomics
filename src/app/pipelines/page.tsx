import type { Metadata } from "next";
import { Suspense } from "react";
import { formatName, getTool, templates } from "@/lib/catalog";
import { OTHER_TOPIC, pipelineInfo } from "@/lib/data/pipeline-topics";
import { PageHeader } from "@/components/ui";
import { templateOutput } from "@/components/PipelineCard";
import { PipelineExplorer, PipelineList, type PipelineRow } from "@/components/PipelineExplorer";

export const metadata: Metadata = { title: "Ready-made pipelines" };

/** The list runs in the browser: it gets these rows rather than the whole tool catalog. */
function pipelineRows(): PipelineRow[] {
  const order = Object.keys(pipelineInfo);
  const rank = (id: string) => (order.includes(id) ? order.indexOf(id) : order.length);
  return [...templates]
    .sort((a, b) => rank(a.id) - rank(b.id))
    .map((t) => {
      const info = pipelineInfo[t.id];
      const steps = t.steps.map((id) => getTool(id)).filter((s) => s !== undefined);
      return {
        id: t.id,
        name: t.name,
        summary: t.summary,
        topic: info?.topic ?? OTHER_TOPIC.id,
        result: info?.result,
        youGet: info?.youGet,
        twoConditions: info?.twoConditions ?? false,
        input: t.input,
        inputName: formatName(t.input),
        outputName: formatName(templateOutput(t)),
        steps: steps.map((s) => s.name),
        needs: [...new Set(steps.flatMap((s) => s.extraInputs ?? []).map((x) => x.label))],
      };
    });
}

export default function PipelinesPage() {
  const rows = pipelineRows();
  return (
    <>
      <PageHeader title="Ready-made pipelines">
        <p className="m-0 text-mu max-w-2xl">Pick the question you want to answer. Every pipeline is already chained and checked for format compatibility, and opens in the builder if you want to change it.</p>
      </PageHeader>
      <Suspense fallback={<PipelineList rows={rows} />}>
        <PipelineExplorer rows={rows} />
      </Suspense>
    </>
  );
}
