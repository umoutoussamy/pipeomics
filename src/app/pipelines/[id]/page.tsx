import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { templates, getTemplate, getTool } from "@/lib/catalog";
import { Arrow, Card, Container, FormatChip, ProBadge } from "@/components/ui";
import { templateOutput } from "@/components/PipelineCard";

export function generateStaticParams() {
  return templates.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: PageProps<"/pipelines/[id]">): Promise<Metadata> {
  const { id } = await params;
  const t = getTemplate(id);
  return t ? { title: t.name, description: t.summary } : {};
}

export default async function TemplatePage({ params }: PageProps<"/pipelines/[id]">) {
  const { id } = await params;
  const t = getTemplate(id);
  if (!t) notFound();
  const steps = t.steps.map((s) => getTool(s)!).filter(Boolean);
  const extras = [...new Map(steps.flatMap((s) => s.extraInputs ?? []).map((x) => [x.label, x])).values()];

  return (
    <>
      <section className="border-b border-bd bg-sf">
        <Container className="py-10 flex flex-col gap-3">
          <nav aria-label="Breadcrumb" className="text-sm text-mu">
            <Link className="link" href="/pipelines">Pipelines</Link> / {t.dataType}
          </nav>
          <h1 className="font-display text-4xl sm:text-[44px] leading-tight font-bold m-0">{t.name}</h1>
          <p className="m-0 text-lg text-mu max-w-3xl">{t.summary}</p>
          <div>
            <Link href={`/builder?template=${t.id}`} className="inline-flex items-center gap-2 min-h-11 px-4 rounded-xl bg-tx text-bg font-semibold hover:opacity-90">
              Open in the builder <ProBadge />
            </Link>
          </div>
        </Container>
      </section>
      <Container className="py-8 flex flex-col gap-6">
        <Card className="flex flex-col gap-4">
          <h2 className="font-display text-xl font-semibold m-0">Steps</h2>
          <div className="flex flex-wrap items-center gap-2.5">
            <FormatChip id={t.input} />
            {steps.map((s) => (
              <span key={s.id} className="contents">
                <Arrow />
                <Link href={`/tools/${s.id}`} className="px-3 py-2 rounded-lg bg-sf border border-bd font-semibold text-sm hover:border-ac">
                  {s.name}
                </Link>
              </span>
            ))}
            <Arrow />
            <FormatChip id={templateOutput(t)} on />
          </div>
          <ol className="m-0 pl-5 flex flex-col gap-2">
            {steps.map((s) => (
              <li key={s.id}>
                <span className="font-medium">{s.name}</span>: <span className="text-mu">{s.summary}</span>
              </li>
            ))}
          </ol>
        </Card>
        <Card className="flex flex-col gap-3">
          <h2 className="font-display text-xl font-semibold m-0">What you need</h2>
          <ul className="m-0 pl-5 flex flex-col gap-1.5">
            <li className="flex flex-wrap items-center gap-1.5">Your data: <FormatChip id={t.input} /></li>
            {extras.map((x) => (
              <li key={x.label} className="flex flex-wrap items-center gap-1.5">
                {x.label}
                {x.formats.map((f) => (
                  <FormatChip key={f} id={f} />
                ))}
              </li>
            ))}
          </ul>
        </Card>
      </Container>
    </>
  );
}
