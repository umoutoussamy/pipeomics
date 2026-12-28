import type { Metadata } from "next";
import { Suspense } from "react";
import { formatName, templates } from "@/lib/catalog";
import { OTHER_TOPIC, pipelineInfo } from "@/lib/data/pipeline-topics";
import { templateOutputs, templateRows } from "@/lib/templates";
import { PageHeader } from "@/components/ui";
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
      const lines = templateRows(t);
      const tools = lines.flatMap((l) => l.tools);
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
        outputNames: templateOutputs(t).map(formatName),
        lines: lines.map((l) => ({ label: l.label, name: l.name, steps: l.tools.map((s) => s.name) })),
        stepCount: tools.length,
        needs: [...new Set(tools.flatMap((s) => s.extraInputs ?? []).map((x) => x.label))],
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
