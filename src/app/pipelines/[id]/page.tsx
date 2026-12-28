import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { templates, getTemplate } from "@/lib/catalog";
import { Arrow, Card, Container, FormatChip } from "@/components/ui";
import { templateNeeds, templateOutputs, templateRows } from "@/lib/templates";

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
  const rows = templateRows(t);
  const steps = [...new Set(rows.flatMap((r) => r.tools))];
  const extras = templateNeeds(t);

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
              Open in the builder
            </Link>
          </div>
        </Container>
      </section>
      <Container className="py-8 flex flex-col gap-6">
        <Card className="flex flex-col gap-4">
          <h2 className="font-display text-xl font-semibold m-0">Steps</h2>
          {rows.map((r) => (
            <div key={r.joined ? "join" : r.label} className={r.label ? `border-l-2 border-bd pl-4 ${r.label.length > 1 ? "ml-8" : "ml-2"}` : undefined}>
              {r.joined && !r.label && <h3 className="m-0 mb-2 text-base font-semibold">Then, the branches join: {r.name.toLowerCase()}</h3>}
              {r.label && (
                <h3 className="m-0 mb-2 text-base font-semibold"><span className="font-mono text-ac">{r.label}</span> {r.name}</h3>
              )}
              <div className="flex flex-wrap items-center gap-2.5">
                {!r.label && !r.joined && <FormatChip id={t.input} />}
                {r.tools.map((s, i) => (
                  <span key={s.id} className="contents">
                    {(i > 0 || !r.label) && <Arrow />}
                    <Link href={`/tools/${s.id}`} className="px-3 py-2 rounded-lg bg-sf border border-bd font-semibold text-sm hover:border-ac">
                      {s.name}
                    </Link>
                  </span>
                ))}
                {(t.branches ? r.outputs : templateOutputs(t)).map((f, i) => (
                  <span key={f} className="contents">
                    {i === 0 && <Arrow />}
                    <FormatChip id={f} on />
                  </span>
                ))}
              </div>
            </div>
          ))}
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
        {t.tested && (
          <Card className="flex flex-col gap-3">
            <h2 className="font-display text-xl font-semibold m-0">Our test of the whole pipeline</h2>
            <p className="m-0">{t.tested}</p>
          </Card>
        )}
        {t.basedOn && (
          <Card className="flex flex-col gap-3">
            <h2 className="font-display text-xl font-semibold m-0">Based on</h2>
            <ul className="m-0 pl-5 flex flex-col gap-1.5">
              {t.basedOn.map((b) => (
                <li key={b.doi}>
                  <a className="link" href={`https://doi.org/${b.doi}`} target="_blank" rel="noopener noreferrer">{b.title}</a>
                </li>
              ))}
            </ul>
            <p className="m-0 text-sm text-mu">These publications describe this kind of analysis. The choice of tools and their settings are ours.</p>
          </Card>
        )}
      </Container>
    </>
  );
}
