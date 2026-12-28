import Link from "next/link";
import type { ReactNode } from "react";
import { getFormat } from "@/lib/catalog";
import { isComplete, type Article, type CatalogRecord } from "@/lib/full-catalog";
import { testDate } from "@/lib/format-date";
import { isPipelineReady } from "@/lib/data/pipeline-ready";
import { recordLimit } from "@/lib/use-limits";
import { CompleteBadge, MISSING_LABEL, ReadyBadge, WarningBadge } from "./badges";
import { ReportLink } from "./ReportLink";
import { UseLimitNote } from "./UseLimitNote";
import { CodeBlock } from "./CodeBlock";
import { Card, Container, FormatChip } from "./ui";

/** Page of a tool imported from bio.tools, Bioconda or a publication, or added from its official documentation. It shows only what the sources say. */
export function RecordPage({ r, licenseCorrected = false }: { r: CatalogRecord; licenseCorrected?: boolean }) {
  const fromArticle = r.origin === "Publication";
  return (
    <>
      <section className="border-b border-bd bg-sf">
        <Container className="py-10 flex flex-col gap-3">
          <nav aria-label="Breadcrumb" className="text-sm text-mu">
            <Link className="link" href="/tools">Tools</Link> / {r.name}
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-4xl sm:text-[44px] leading-tight font-bold m-0 break-words min-w-0">{r.name}</h1>
            {isPipelineReady(r.id) && <ReadyBadge id={r.id} />}
            {isComplete(r) && <CompleteBadge />}
            {!!r.warnings?.length && <WarningBadge />}
            {r.dataTypes?.map((d) => (
              <Link key={d} href={`/tools?type=${d}`} className="text-xs font-semibold text-mu uppercase tracking-wider border border-bd rounded-md px-2 py-0.5 hover:text-ac">
                {d}
              </Link>
            ))}
          </div>
          {fromArticle && (
            <p className="m-0 text-sm text-mu max-w-3xl">
              Found in a publication: this page was created automatically from the article and has not been checked by hand.
            </p>
          )}
          {r.homepage && (
            <div>
              <a href={r.homepage} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 px-4 rounded-xl border border-bd text-tx font-medium hover:bg-sf2">
                {fromArticle ? "Source code" : "Official website"}
              </a>
            </div>
          )}
        </Container>
      </section>

      <Container className="py-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex flex-col gap-6 min-w-0">
          {!!r.warnings?.length && (
            <div role="note" className="bg-rds text-rd rounded-2xl p-5 flex flex-col gap-1">
              <span className="font-semibold">Check before you use this tool</span>
              {r.warnings.map((w) => (
                <span key={w} className="text-sm">{w}</span>
              ))}
            </div>
          )}
          <UseLimitNote limit={recordLimit(r, licenseCorrected)} />
          {!isComplete(r) && (
            <div role="note" className="bg-ors text-or rounded-2xl p-5 text-sm">
              <span className="font-semibold">This page is incomplete.</span> Not documented yet: {r.missing!.map((m) => MISSING_LABEL[m]).join(", ")}.
            </div>
          )}

          {r.description && (
            <Section title={fromArticle ? "Title of the article" : "Overview"}>
              <p className="m-0 break-words">{r.description}</p>
            </Section>
          )}

          <Section title="Input and output formats">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <FormatList title="Reads" list={r.inputs} />
                <OfficialSource source={r.sources?.input} />
              </div>
              <div className="flex flex-col gap-2">
                <FormatList title="Writes" list={r.outputs} on />
                <OfficialSource source={r.sources?.output} />
              </div>
            </div>
          </Section>

          <Section title="Install">
            <div className="flex flex-col gap-2">
              {r.conda ? (
                <CodeBlock label={r.condaForge ? "Conda (conda-forge)" : "Conda (Bioconda)"} code={`conda install -c conda-forge -c bioconda ${r.conda}`} />
              ) : r.installText ? (
                <p className="m-0">{r.installText}</p>
              ) : (
                <p className="m-0 text-sm text-mu">No Bioconda package known. See the {fromArticle ? "source code" : "official website"} for instructions.</p>
              )}
              <OfficialSource source={r.sources?.install} />
            </div>
          </Section>

          {!!r.pubs?.length && (
            <Section title="Articles">
              <ArticleList list={r.pubs} />
            </Section>
          )}
        </div>

        <aside className="flex flex-col gap-4 min-w-0">
          <Card className="flex flex-col gap-3 text-sm">
            <Info label="License" value={r.license ?? "Unknown"} />
            <OfficialSource source={r.sources?.license} />
            {r.licenseNote && <span className="text-xs text-or">Sources disagree: {r.licenseNote}.</span>}
            {r.languages && <Info label="Language" value={r.languages.join(", ")} />}
            {r.version && <Info label="Bioconda version" value={r.version} />}
            {r.kinds && <Info label="Type" value={r.kinds.join(", ")} />}
          </Card>
          {(r.operations || r.topics) && (
            <Card className="flex flex-col gap-2 text-sm">
              <span className="font-semibold">Tasks and topics</span>
              <span className="text-mu break-words">{[...new Set([...(r.operations ?? []), ...(r.topics ?? [])])].join(" · ")}</span>
            </Card>
          )}
          {r.sameName && (
            <Card className="flex flex-col gap-2 text-sm">
              <span className="font-semibold">Same name, maybe another tool</span>
              {r.sameName.map((id) => (
                <Link key={id} className="link break-all" href={`/tools/${encodeURIComponent(id)}`}>{id}</Link>
              ))}
            </Card>
          )}
          <Card className="flex flex-col gap-2 text-sm">
            <span className="font-semibold">Where this comes from</span>
            <Source r={r} />
            {r.checkedOn && !!Object.keys(r.sources ?? {}).length && (
              <span className="text-mu">Fields with a source link were read in the official documentation on {testDate(r.checkedOn)}.{!isPipelineReady(r.id) && " We have not run the tool."}</span>
            )}
          </Card>
          <ReportLink id={r.id} />
        </aside>
      </Container>
    </>
  );
}

function Source({ r }: { r: CatalogRecord }) {
  const link = (label: string) => (
    <a className="link" href={r.sourceUrl} target="_blank" rel="noopener noreferrer">{label}</a>
  );
  if (r.origin === "Publication") return <span className="text-mu">Name and code link taken from the {link("article")}.</span>;
  if (r.origin === "PipeOmics") return <span className="text-mu">Added by PipeOmics from the {link("official website")} of the tool.</span>;
  if (r.origin === "Bioconda") return <span className="text-mu">Based on the {link("Bioconda recipe")}.</span>;
  return (
    <span className="text-mu">
      Adapted from the {link("bio.tools record")}, licensed under{" "}
      <a className="link" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
      {r.origin === "bio.tools+Bioconda" && ", with package data from Bioconda"}.
    </span>
  );
}

/** The official page a fact was read in. */
function OfficialSource({ source }: { source?: { url: string; note?: string } }) {
  if (!source) return null;
  return (
    <span className="text-xs text-mu">
      <a className="link" href={source.url} target="_blank" rel="noopener noreferrer">Official source</a>
      {source.note && <>. {source.note}</>}
    </span>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card>
      <h2 className="font-display text-xl font-semibold m-0 mb-3">{title}</h2>
      {children}
    </Card>
  );
}

function FormatList({ title, list, on = false }: { title: string; list?: string[]; on?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium">{title}</span>
      {list?.length ? (
        <div className="flex flex-wrap gap-1.5">
          {list.map((f) => (getFormat(f) ? <FormatChip key={f} id={f} on={on} /> : <span key={f} className={`chip${on ? " chip-on" : ""}`}>{f}</span>))}
        </div>
      ) : (
        <span className="text-sm text-mu">Not documented yet.</span>
      )}
    </div>
  );
}

export function ArticleList({ list }: { list: Article[] }) {
  return (
    <ul className="list-none m-0 p-0 flex flex-col gap-3 text-sm">
      {list.map((a) => {
        const url = a.doi ? `https://doi.org/${a.doi}` : `https://pubmed.ncbi.nlm.nih.gov/${a.pmid}/`;
        const where = [a.journal, a.year, a.preprint && "preprint"].filter(Boolean).join(", ");
        return (
          <li key={url} className="flex flex-col gap-0.5">
            <a className="link break-words" href={url} target="_blank" rel="noopener noreferrer">{a.title ?? a.doi ?? `PubMed ${a.pmid}`}</a>
            {where && <span className="text-mu">{where}</span>}
          </li>
        );
      })}
    </ul>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-mu shrink-0">{label}</span>
      <span className="text-right font-medium break-words min-w-0">{value}</span>
    </div>
  );
}
