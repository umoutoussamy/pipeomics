"use client";

import { useId, useMemo, useState } from "react";
import { formatName, tools } from "@/lib/catalog";
import { linkTo, toolStep, type Flow, type Link, type Pipeline } from "@/lib/pipeline";
import type { Tool } from "@/lib/types";
import { ConverterIcon } from "../converter";

/** What people most often do next with a format. After these, the most used tools that read it. */
const NEXT: Record<string, string[]> = {
  fastq: ["fastqc", "fastp", "kraken2", "spades"],
  bam: ["gatk-hc", "bamcoverage", "qualimap", "featurecounts", "mosdepth"],
  "expression-matrix": ["deseq2", "bioconductor-pcatools", "pheatmap"],
  tsv: ["bioconductor-enhancedvolcano", "fgsea", "clusterprofiler", "topgo"],
  vcf: ["snpeff", "vep", "plink"],
  fasta: ["prokka", "quast", "diamond", "hmmer"],
};
const SHOWN = 6;

const byPopularity = (a: Tool, b: Tool) => b.popularity - a.popularity;
const linkOf = (p: Pipeline, flow: Flow, tool: Tool) => linkTo(p, toolStep(tool.id), flow);

function suggestions(p: Pipeline, flow: Flow, skip: string[]): Tool[] {
  // Few tools read a table of contigs, and those that read a table of genes would not understand it.
  if (flow.joined === "bins") return [];
  const first = NEXT[flow.format] ?? [];
  const rank = (t: Tool) => (first.includes(t.id) ? first.indexOf(t.id) : first.length);
  return tools
    .filter((t) => !skip.includes(t.id) && linkOf(p, flow, t).status === "ok")
    .sort((a, b) => rank(a) - rank(b) || byPopularity(a, b))
    .slice(0, 3);
}

/** The tools that match every word. Those that read the data as it is come first, then those that need a converter. */
function search(p: Pipeline, flow: Flow, words: string[]): { tool: Tool; link: Link }[] {
  const order = { ok: 0, convert: 1, blocked: 2 };
  const startsWithQuery = (t: Tool) => (t.name.toLowerCase().startsWith(words.join(" ")) ? 0 : 1);
  return tools
    .filter((t) => {
      const name = t.name.toLowerCase();
      const text = ` ${[t.name, t.category, t.summary, ...[...t.inputs, ...t.outputs].map(formatName)].join(" ").toLowerCase().replace(/[^a-z0-9]+/g, " ")}`;
      // At the start of a word: "plot" must not find "haplotype". A long word can also be the end of a name.
      return words.every((w) => text.includes(` ${w}`) || (w.length > 4 && name.includes(w)));
    })
    .map((tool) => ({ tool, link: linkOf(p, flow, tool) }))
    .sort((a, b) => order[a.link.status] - order[b.link.status] || startsWithQuery(a.tool) - startsWithQuery(b.tool) || byPopularity(a.tool, b.tool));
}

function Fit({ link, format }: { link: Link; format: string }) {
  if (link.status === "ok") return <span className="block mt-1 text-xs font-semibold text-ac">Reads {formatName(link.format)}</span>;
  if (link.status === "blocked") return <span className="block mt-1 text-xs font-semibold text-rd">Cannot use {formatName(format)} here</span>;
  return (
    <span className={`mt-1 text-xs font-semibold flex items-start gap-1.5 ${link.lossy ? "text-or" : "text-cv"}`}>
      <span className="mt-0.5"><ConverterIcon size={12} /></span>
      <span>
        Adds a converter: {link.path.map((c) => `${formatName(c.from)} → ${formatName(c.to)}`).join(", then ")}
        {link.lossy && " (loses information)"}
      </span>
    </span>
  );
}

function Choice({ tool, onAdd, children }: { tool: Tool; onAdd: (id: string) => void; children?: React.ReactNode }) {
  return (
    <li>
      <button type="button" onClick={() => onAdd(tool.id)} className="w-full min-h-11 rounded-lg border border-bd bg-sf px-2.5 py-2 text-left text-[13px] leading-snug cursor-pointer hover:border-ac">
        <span className="block text-sm font-semibold">{tool.name}</span>
        <span className="text-mu">{tool.summary}</span>
        {children}
      </button>
    </li>
  );
}

interface AddStepProps {
  pipeline: Pipeline;
  /** The data that waits for the tool. */
  flow: Flow;
  /** The line has no step yet. */
  first: boolean;
  /** Tools not worth suggesting again. */
  skip: string[];
  inputId: string;
  onAdd: (toolId: string) => void;
  onClose?: () => void;
}

/** Where a tool is added to a line: three suggestions, and a search in all the tools. */
export function AddStep({ pipeline, flow, first, skip, inputId, onAdd, onClose }: AddStepProps) {
  const [q, setQ] = useState("");
  const hits = useId();
  const words = q.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const query = words.join(" ");
  const found = useMemo(() => (query ? search(pipeline, flow, query.split(" ")) : []), [pipeline, flow, query]);
  const proposed = useMemo(() => suggestions(pipeline, flow, skip), [pipeline, flow, skip]);
  return (
    <div className="rounded-2xl border-2 border-dashed border-bd p-3.5 flex flex-col gap-2 text-sm">
      <div className="flex items-start gap-2">
        <span className="flex-1">
          What should happen to the <span className="font-semibold">{formatName(flow.format)}</span> {first ? "here" : "next"}?
        </span>
        {onClose && (
          <button type="button" onClick={onClose} className="max-lg:min-h-11 text-ac underline underline-offset-2 cursor-pointer">Close</button>
        )}
      </div>
      <label htmlFor={inputId} className="sr-only">Search all tools</label>
      <input
        id={inputId}
        type="search"
        value={q}
        autoComplete="off"
        placeholder={`Search ${tools.length} tools`}
        aria-controls={hits}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            // Otherwise the same key press would also answer the dialog that a lossy conversion opens.
            e.preventDefault();
            if (found[0] && found[0].link.status !== "blocked") onAdd(found[0].tool.id);
          } else if (e.key === "Escape") onClose?.();
        }}
        className="h-11 w-full min-w-0 px-3 rounded-xl border border-bd bg-sf"
      />
      <div id={hits} className="flex flex-col gap-2">
        {!query && proposed.length > 0 && <span className="text-[13px] text-mu">Suggestions</span>}
        <ul className="list-none m-0 p-0 flex flex-col gap-2">
          {query
            ? found.slice(0, SHOWN).map(({ tool, link }) => (
                <Choice key={tool.id} tool={tool} onAdd={onAdd}><Fit link={link} format={flow.format} /></Choice>
              ))
            : proposed.map((t) => <Choice key={t.id} tool={t} onAdd={onAdd} />)}
        </ul>
        <span role="status" className="text-[13px] text-mu empty:hidden">
          {query && found.length === 0 && `No tool matches “${q.trim()}”. Try another word, such as “alignment” or “tree”.`}
          {found.length > SHOWN && `${found.length - SHOWN} more. Add a word to narrow the search.`}
        </span>
      </div>
    </div>
  );
}
