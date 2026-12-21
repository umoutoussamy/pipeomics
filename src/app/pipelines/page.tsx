import type { Metadata } from "next";
import { templates } from "@/lib/catalog";
import { Container, PageHeader } from "@/components/ui";
import { PipelineCard } from "@/components/PipelineCard";

export const metadata: Metadata = { title: "Ready-made pipelines" };

export default function PipelinesPage() {
  return (
    <>
      <PageHeader eyebrow={`${templates.length} templates`} title="Ready-made pipelines">
        <p className="m-0 text-mu max-w-2xl">Common analyses, already chained and checked for format compatibility. Open one in the builder to change it.</p>
      </PageHeader>
      <Container className="py-8">
        <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(300px,1fr))]">
          {templates.map((t) => (
            <PipelineCard key={t.id} t={t} showSummary />
          ))}
        </div>
      </Container>
    </>
  );
}
