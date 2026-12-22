import Link from "next/link";
import { DATA_TYPES } from "@/lib/types";
import { tools, templates } from "@/lib/catalog";
import { catalogStats, searchCatalog } from "@/lib/full-catalog";
import { CompleteBadge } from "@/components/badges";
import { DataTypeIcon } from "@/components/DataTypeIcon";
import { PipelineCard } from "@/components/PipelineCard";
import { Arrow, Container, FormatChip, ProBadge, SectionTitle } from "@/components/ui";

const TYPE_BLURB: Record<string, string> = {
  DNA: "Alignment, variant calling, assembly",
  RNA: "Quantification, splicing, expression",
  Proteins: "Search, alignment, phylogeny",
  Metagenomics: "Taxonomic profiling, assembly",
  Structure: "Prediction, conversion",
};

const STEPS = [
  ["Find the tool", "Search the catalog by name, task or file format. Every tool has one page with what is known about it: what it does, how to install it, its license and its article."],
  ["Check the formats", "Each page lists the formats the tool reads and writes when they are documented, with links to plain-language format sheets."],
  ["Chain and run", "In the builder, chain tools together. Mismatched formats are converted automatically, with a warning if information would be lost. Download the result as a script; running it on our servers is coming soon."],
];

export default function Home() {
  const { total, complete } = catalogStats();
  const featured = searchCatalog({ badge: "complete" }).rows.slice(0, 6);
  return (
    <>
      <section className="border-b border-bd bg-sf">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 pt-20 pb-20 flex flex-col items-center text-center gap-5">
          <span className="font-mono text-[13px] text-ac px-3 py-1 rounded-full bg-acs">{total.toLocaleString("en")} bioinformatics tools and counting</span>
          <h1 className="font-display m-0 text-5xl sm:text-6xl leading-[1.05] font-bold max-w-3xl">Every bioinformatics tool, decoded.</h1>
          <p className="m-0 text-lg sm:text-[19px] text-mu max-w-2xl">
            How to install it, what it reads, what it writes, and how to chain it with others into a pipeline that actually runs.
          </p>
          <form role="search" action="/tools" className="w-full max-w-2xl flex gap-2 mt-2">
            <label htmlFor="q" className="sr-only">Search tools and formats</label>
            <input
              id="q"
              name="q"
              type="search"
              placeholder="Find a tool or a format… e.g. FastQC, BAM, variant calling"
              className="flex-1 min-w-0 h-14 px-4 rounded-xl border border-bd bg-bg text-tx text-base"
            />
            <button type="submit" className="min-h-14 px-5 rounded-xl bg-ac text-sf font-semibold cursor-pointer hover:opacity-90">
              Search
            </button>
          </form>
          <div className="flex flex-wrap gap-2 justify-center items-center text-mu text-sm">
            Popular formats:
            {["fastq", "fasta", "bam", "vcf", "gtf"].map((f) => (
              <FormatChip key={f} id={f} />
            ))}
          </div>
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            <Link href="/tools" className="inline-flex items-center min-h-12 px-5 rounded-xl font-semibold border border-bd text-tx hover:bg-sf2">
              Browse the catalog
            </Link>
            <Link href="/builder" className="inline-flex items-center gap-2 min-h-12 px-5 rounded-xl font-semibold bg-tx text-bg hover:opacity-90">
              Build a pipeline <ProBadge />
            </Link>
          </div>
        </div>
      </section>

      <Container className="pt-14">
        <SectionTitle>Browse by data type</SectionTitle>
        <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(210px,1fr))]">
          {DATA_TYPES.map((dt) => {
            const top = tools
              .filter((t) => t.dataTypes.includes(dt))
              .sort((a, b) => b.popularity - a.popularity)
              .slice(0, 3);
            return (
              <Link key={dt} href={`/tools?type=${dt}`} className="bg-sf border border-bd rounded-2xl p-5 text-tx flex flex-col gap-2.5 hover:border-ac transition-colors">
                <DataTypeIcon type={dt} />
                <span className="font-display text-lg font-semibold">{dt}</span>
                <span className="text-mu text-sm">{TYPE_BLURB[dt]}</span>
                <span className="font-mono text-xs text-mu">{top.map((t) => t.name).join(" · ")}</span>
              </Link>
            );
          })}
        </div>
      </Container>

      <Container className="pt-14">
        <div className="flex flex-wrap justify-between items-baseline gap-3 mb-4">
          <SectionTitle>Best documented tools</SectionTitle>
          <Link className="link" href="/tools?badge=complete">See all {complete.toLocaleString("en")} complete pages</Link>
        </div>
        <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
          {featured.map((t) => (
            <Link key={t.id} href={`/tools/${t.id}`} className="bg-sf border border-bd rounded-2xl p-5 text-tx flex flex-col gap-2 hover:border-ac transition-colors">
              <span className="flex flex-wrap items-center gap-2">
                <span className="font-display text-lg font-semibold">{t.name}</span>
                <CompleteBadge />
              </span>
              <span className="text-mu text-sm">{t.summary}</span>
            </Link>
          ))}
        </div>
      </Container>

      <Container className="pt-14">
        <SectionTitle>From a raw file to a result</SectionTitle>
        <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
          {STEPS.map(([title, text], i) => (
            <div key={title} className="bg-sf border border-bd rounded-2xl p-5 flex flex-col gap-2">
              <span className="font-mono w-8 h-8 rounded-lg grid place-items-center bg-acs text-ac font-medium">{i + 1}</span>
              <span className="font-display text-lg font-semibold">{title}</span>
              <span className="text-mu">{text}</span>
            </div>
          ))}
        </div>
        <div className="bg-sf border border-bd rounded-2xl mt-4 p-5 flex flex-col gap-3.5">
          <span className="text-[13px] text-mu">Example: germline variant calling, every link checked for format compatibility</span>
          <div className="flex flex-wrap items-center gap-2.5">
            <FormatChip id="fastq" />
            {["fastp", "BWA-MEM2", "SAMtools sort", "GATK HaplotypeCaller"].map((name) => (
              <span key={name} className="contents">
                <Arrow />
                <span className="px-3 py-2 rounded-lg bg-sf border border-bd font-semibold text-sm">{name}</span>
              </span>
            ))}
            <Arrow />
            <FormatChip id="vcf" on />
          </div>
        </div>
      </Container>

      <Container className="pt-14">
        <div className="flex flex-wrap justify-between items-baseline gap-3 mb-4">
          <SectionTitle>Ready-made pipelines</SectionTitle>
          <Link className="link" href="/pipelines">See all templates</Link>
        </div>
        <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
          {templates.slice(0, 3).map((t) => (
            <PipelineCard key={t.id} t={t} />
          ))}
        </div>
      </Container>
    </>
  );
}
