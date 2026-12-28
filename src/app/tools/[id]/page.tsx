import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tools, getTool, toolsAfter, toolsBefore, formatName } from "@/lib/catalog";
import { curatedArticles, getRecord, isComplete, missingOf } from "@/lib/full-catalog";
import { isPipelineReady } from "@/lib/data/pipeline-ready";
import { CompleteBadge, ReadyBadge } from "@/components/badges";
import { ArticleList, RecordPage } from "@/components/RecordPage";
import { ToolTestCard } from "@/components/ToolTestCard";
import { ReportLink } from "@/components/ReportLink";
import { UseLimitNote } from "@/components/UseLimitNote";
import { correctRecord, correctTool, getCorrection } from "@/lib/server/corrections";
import { Card, Container, FormatChip } from "@/components/ui";
import { exampleCommand } from "@/lib/settings";
import { TOOL_LIMITS } from "@/lib/use-limits";
import { CodeBlock } from "@/components/CodeBlock";

/** Hand-checked tools are built ahead; the other pages are built on their first visit. */
export function generateStaticParams() {
  return tools.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: PageProps<"/tools/[id]">): Promise<Metadata> {
  const { id } = await params;
  const t = getTool(id);
  if (t) return { title: t.name, description: t.summary };
  const record = getRecord(decodeURIComponent(id));
  const r = record && correctRecord(record, await getCorrection(record.id));
  return r ? { title: r.name, description: r.description?.slice(0, 200) } : {};
}

export default async function ToolPage({ params }: PageProps<"/tools/[id]">) {
  const { id } = await params;
  const catalogTool = getTool(id);
  if (!catalogTool) {
    const record = getRecord(decodeURIComponent(id));
    if (!record) notFound();
    const correction = await getCorrection(record.id);
    return <RecordPage r={correctRecord(record, correction)} licenseCorrected={!!correction?.license} />;
  }
  const tool = correctTool(catalogTool, await getCorrection(catalogTool.id));
  const articles = curatedArticles(id);
  const before = toolsBefore(tool);
  const after = toolsAfter(tool);

  return (
    <>
      <section className="border-b border-bd bg-sf">
        <Container className="py-10 flex flex-col gap-3">
          <nav aria-label="Breadcrumb" className="text-sm text-mu">
            <Link className="link" href="/tools">Tools</Link> / {tool.category}
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-4xl sm:text-[44px] leading-tight font-bold m-0">{tool.name}</h1>
            {isPipelineReady(tool.id) && <ReadyBadge id={tool.id} />}
            {isComplete({ missing: missingOf(tool) }) && <CompleteBadge />}
            {tool.dataTypes.map((d) => (
              <Link key={d} href={`/tools?type=${d}`} className="text-xs font-semibold text-mu uppercase tracking-wider border border-bd rounded-md px-2 py-0.5 hover:text-ac">
                {d}
              </Link>
            ))}
          </div>
          <p className="m-0 text-lg text-mu max-w-3xl">{tool.summary}</p>
          <div className="flex flex-wrap gap-3 mt-1">
            <Link href={`/builder?add=${tool.id}`} className="inline-flex items-center gap-2 min-h-11 px-4 rounded-xl bg-tx text-bg font-semibold hover:opacity-90">
              Add to a pipeline
            </Link>
            <a href={tool.homepage} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 px-4 rounded-xl border border-bd text-tx font-medium hover:bg-sf2">
              Official website
            </a>
          </div>
        </Container>
      </section>

      <Container className="py-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6 min-w-0">
          <Card>
            <h2 className="font-display text-xl font-semibold m-0 mb-2">Overview</h2>
            <p className="m-0">{tool.description}</p>
          </Card>

          <Card>
            <h2 className="font-display text-xl font-semibold m-0 mb-4">Input and output formats</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium">Reads</span>
                <div className="flex flex-wrap gap-1.5">
                  {tool.inputs.map((f) => (
                    <FormatChip key={f} id={f} />
                  ))}
                </div>
                {tool.extraInputs?.map((x) => (
                  <div key={x.label} className="text-sm text-mu flex flex-wrap items-center gap-1.5">
                    Also needs: {x.label}
                    {x.formats.map((f) => (
                      <FormatChip key={f} id={f} />
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium">Writes</span>
                <div className="flex flex-wrap gap-1.5">
                  {tool.outputs.map((f) => (
                    <FormatChip key={f} id={f} on />
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <UseLimitNote limit={TOOL_LIMITS[tool.id]} />

          <Card className="flex flex-col gap-4">
            <h2 className="font-display text-xl font-semibold m-0">Install</h2>
            {tool.install.conda && <CodeBlock label="Conda (Bioconda)" code={tool.install.conda} />}
            {tool.install.docker && <CodeBlock label="Docker" code={tool.install.docker} />}
            {tool.install.source && (
              <p className="m-0 text-sm">
                Source code and releases:{" "}
                <a className="link break-all" href={tool.install.source} target="_blank" rel="noopener noreferrer">
                  {tool.install.source}
                </a>
              </p>
            )}
            {tool.install.docker?.includes("<tag>") && (
              <p className="m-0 text-xs text-mu">Replace &lt;tag&gt; with a version tag listed on quay.io/biocontainers.</p>
            )}
          </Card>

          <Card className="flex flex-col gap-3">
            <h2 className="font-display text-xl font-semibold m-0">Example command</h2>
            <CodeBlock
              code={exampleCommand(tool, [...(tool.prepare?.split(" && ") ?? []), tool.command].join("\n"))
                .replaceAll("{format}", tool.formatOptions?.[tool.outputs[0]] ?? "")
                .replaceAll(" && ", "\n")
                .replaceAll("{in}", `input${tool.inputs[0] ? "." + tool.inputs[0] : ""}`)
                .replaceAll("{in1}", "reads_R1.fastq")
                .replaceAll("{in2}", "reads_R2.fastq")
                .replaceAll("{out}", `output.${tool.outputs[0]}`)
                .replaceAll("{ref}", "reference.fasta")
                .replaceAll("{annot}", "annotation.gtf")
                .replaceAll("{sets}", "gene_sets.gmt")
                .replaceAll("{refbase}", "reference")
                .replaceAll("{sample}", "sample1")
                .replaceAll("{threads}", "4")
                .replaceAll("{shared}", "")
                .replaceAll("{logs}", ".")
                .replaceAll("{outdir}", "results/")}
            />
            {tool.script && <CodeBlock label={tool.script.name} code={tool.script.code} />}
            {tool.settings && (
              <p className="m-0 text-sm">
                <span className="font-medium">You can set in the builder: </span>
                {tool.settings.map((s) => s.setting.label.toLowerCase()).join(", ")}.
              </p>
            )}
            <p className="m-0 text-xs text-mu">A minimal example. Check the official documentation for the options that fit your data.</p>
          </Card>

          <ToolTestCard id={tool.id} />

          <Card className="flex flex-col gap-4">
            <h2 className="font-display text-xl font-semibold m-0">Compatible tools</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <ToolList title={`Can feed ${tool.name}`} list={before} />
              <ToolList title={`Can use ${tool.name}'s output`} list={after} />
            </div>
          </Card>
        </div>

        <aside className="flex flex-col gap-4">
          <Card className="flex flex-col gap-3 text-sm">
            <Info label="Category" value={tool.category} />
            <Info label="Language" value={tool.language} />
            <Info label="License" value={tool.license} />
            <Info label="Latest version" value="See the official releases" />
          </Card>
          {!tool.citation && articles.length > 0 && (
            <Card className="flex flex-col gap-2 text-sm">
              <span className="font-semibold">Articles</span>
              <ArticleList list={articles} />
            </Card>
          )}
          {tool.citation && (
            <Card className="flex flex-col gap-2 text-sm">
              <span className="font-semibold">How to cite</span>
              <span className="text-mu">{tool.citation}</span>
            </Card>
          )}
          <ReportLink id={tool.id} />
        </aside>
      </Container>
    </>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-mu">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );
}

function ToolList({ title, list }: { title: string; list: { id: string; name: string; outputs: string[]; inputs: string[] }[] }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium">{title}</span>
      {list.length === 0 ? (
        <span className="text-sm text-mu">None in the catalog yet.</span>
      ) : (
        <ul className="list-none m-0 p-0 flex flex-wrap gap-1.5">
          {list.map((t) => (
            <li key={t.id}>
              <Link href={`/tools/${t.id}`} className="inline-flex px-2.5 py-1 rounded-lg border border-bd bg-sf text-sm hover:border-ac hover:text-ac" title={`${t.inputs.map(formatName).join(", ")} → ${t.outputs.map(formatName).join(", ")}`}>
                {t.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
