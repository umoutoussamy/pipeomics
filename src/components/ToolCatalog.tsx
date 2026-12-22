"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { tools, formats, formatName } from "@/lib/catalog";
import { DATA_TYPES, type DataType } from "@/lib/types";
import { Arrow, FormatChip } from "./ui";

const selectCls = "h-11 px-3 rounded-xl border border-bd bg-sf text-tx";

export function ToolCatalog() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [type, setType] = useState<DataType | "">((params.get("type") as DataType) ?? "");
  const [input, setInput] = useState(params.get("input") ?? "");
  const [output, setOutput] = useState(params.get("output") ?? "");
  const [language, setLanguage] = useState("");
  const [sort, setSort] = useState<"popularity" | "name">("popularity");

  const languages = useMemo(() => [...new Set(tools.map((t) => t.language))].sort(), []);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return tools
      .filter((t) => {
        if (type && !t.dataTypes.includes(type)) return false;
        if (input && !t.inputs.includes(input)) return false;
        if (output && !t.outputs.includes(output)) return false;
        if (language && t.language !== language) return false;
        if (!needle) return true;
        const hay = [t.name, t.category, t.summary, ...t.inputs.map(formatName), ...t.outputs.map(formatName)].join(" ").toLowerCase();
        return needle.split(/\s+/).every((w) => hay.includes(w));
      })
      .sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : b.popularity - a.popularity));
  }, [q, type, input, output, language, sort]);

  const formatHits = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    return formats.filter((f) => f.name.toLowerCase().includes(needle) || f.extensions.some((e) => e.includes(needle)));
  }, [q]);

  const reset = () => {
    setQ("");
    setType("");
    setInput("");
    setOutput("");
    setLanguage("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8 grid gap-6 lg:grid-cols-[260px_1fr]">
      <aside aria-label="Filters" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cat-q" className="text-sm font-medium">Search</label>
          <input id="cat-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, task or format" className={selectCls} />
        </div>
        <fieldset className="flex flex-col gap-1.5 border-0 p-0 m-0">
          <legend className="text-sm font-medium mb-1.5">Data type</legend>
          <div className="flex flex-wrap gap-1.5">
            {(["", ...DATA_TYPES] as const).map((dt) => (
              <button
                key={dt || "all"}
                type="button"
                aria-pressed={type === dt}
                onClick={() => setType(dt)}
                className={`min-h-9 px-3 rounded-lg border text-sm cursor-pointer ${type === dt ? "bg-acs text-ac border-ac" : "border-bd bg-sf text-tx hover:bg-sf2"}`}
              >
                {dt || "All"}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cat-in" className="text-sm font-medium">Reads (input format)</label>
          <select id="cat-in" value={input} onChange={(e) => setInput(e.target.value)} className={selectCls}>
            <option value="">Any</option>
            {formats.map((f) => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cat-out" className="text-sm font-medium">Writes (output format)</label>
          <select id="cat-out" value={output} onChange={(e) => setOutput(e.target.value)} className={selectCls}>
            <option value="">Any</option>
            {formats.map((f) => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cat-lang" className="text-sm font-medium">Language</label>
          <select id="cat-lang" value={language} onChange={(e) => setLanguage(e.target.value)} className={selectCls}>
            <option value="">Any</option>
            {languages.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>
        <button type="button" onClick={reset} className="self-start text-sm text-ac underline cursor-pointer">
          Clear filters
        </button>
      </aside>

      <section aria-label="Results" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="m-0 text-mu" aria-live="polite">
            {results.length} {results.length === 1 ? "tool" : "tools"}
          </p>
          <label className="flex items-center gap-2 text-sm">
            Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value as "popularity" | "name")} className={selectCls}>
              <option value="popularity">Popularity</option>
              <option value="name">Name</option>
            </select>
          </label>
        </div>

        {formatHits.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-sm text-mu">
            Matching formats:
            {formatHits.map((f) => (
              <FormatChip key={f.id} id={f.id} />
            ))}
          </div>
        )}

        <ul className="list-none m-0 p-0 grid gap-3">
          {results.map((t) => (
            <li key={t.id}>
              <Link href={`/tools/${t.id}`} className="bg-sf border border-bd rounded-2xl p-5 text-tx flex flex-col gap-2 hover:border-ac transition-colors">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display text-lg font-semibold">{t.name}</span>
                  <span className="text-xs text-mu">
                    {t.category} · {t.language} · {t.license}
                  </span>
                </div>
                <span className="text-mu text-sm">{t.summary}</span>
                <span className="flex flex-wrap items-center gap-1.5">
                  {t.inputs.map((f) => (
                    <FormatChip key={f} id={f} link={false} />
                  ))}
                  <Arrow />
                  {t.outputs.map((f) => (
                    <FormatChip key={f} id={f} on link={false} />
                  ))}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {results.length === 0 && <p className="text-mu">No tool matches these filters yet.</p>}
      </section>
    </div>
  );
}
