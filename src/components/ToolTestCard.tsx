import Link from "next/link";
import type { ReactNode } from "react";
import { NOT_READY, TOOL_TESTS } from "@/lib/data/tool-tests";
import { isPipelineReady, PIPELINE_READY } from "@/lib/data/pipeline-ready";
import { testDate } from "@/lib/format-date";
import { Card } from "./ui";

/** What we ran before giving the "Pipeline-ready" badge, or why the tool does not have it. */
export function ToolTestCard({ id }: { id: string }) {
  const ready = isPipelineReady(id);
  if (!ready && !Object.hasOwn(NOT_READY, id)) return null;
  const test = Object.hasOwn(TOOL_TESTS, id) ? TOOL_TESTS[id] : undefined;
  return (
    <div id="test" className="scroll-mt-20">
      <Card className="flex flex-col gap-3">
        <h2 className="font-display text-xl font-semibold m-0">{ready ? "How we tested it" : "Not Pipeline-ready"}</h2>
        {ready ? (
          <dl className="m-0 grid gap-x-6 gap-y-3 sm:grid-cols-[120px_minmax(0,1fr)]">
            <Row label="Version">{PIPELINE_READY[id].version}</Row>
            <Row label="Date">{testDate(PIPELINE_READY[id].testedOn)}</Row>
            {test && <Row label="Data">{test.data}</Row>}
            {test && <Row label="Result">{test.result}</Row>}
            {test?.note && <Row label="Good to know">{test.note}</Row>}
          </dl>
        ) : (
          <p className="m-0">{NOT_READY[id]}</p>
        )}
        <p className="m-0 text-sm">
          <Link className="link" href="/how-we-test">How we test tools</Link>
        </p>
      </Card>
    </div>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 sm:contents">
      <dt className="text-mu">{label}</dt>
      <dd className="m-0 break-words min-w-0">{children}</dd>
    </div>
  );
}
