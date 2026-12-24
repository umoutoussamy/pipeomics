"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { formats } from "@/lib/catalog";
import { DATA_TYPES } from "@/lib/types";

const selectCls = "h-11 px-3 rounded-xl border border-bd bg-sf text-tx";

/** The filters live in the URL, so a filtered list can be shared and the server does the search. */
export function CatalogFilters({ languages, showReady }: { languages: string[]; showReady: boolean }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const urlQ = params.get("q") ?? "";
  const [q, setQ] = useState(urlQ);
  const [lastUrlQ, setLastUrlQ] = useState(urlQ);
  const [open, setOpen] = useState(false);
  const active = ["badge", "type", "input", "output", "language"].filter((k) => params.get(k)).length;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Follow the URL when it changes from elsewhere (back button, header search).
  if (urlQ !== lastUrlQ) {
    setLastUrlQ(urlQ);
    setQ(urlQ);
  }
  useEffect(() => () => clearTimeout(timer.current), []);

  const set = (key: string, value: string) => {
    clearTimeout(timer.current);
    const next = new URLSearchParams(window.location.search);
    if (key !== "q") {
      if (q.trim()) next.set("q", q.trim());
      else next.delete("q");
    }
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false });
  };

  const typeQ = (value: string) => {
    setQ(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => set("q", value.trim()), 300);
  };

  const pills = (key: string, options: [string, string][]) => (
    <div className="flex flex-wrap gap-1.5">
      {options.map(([value, label]) => {
        const on = (params.get(key) ?? "") === value;
        return (
          <button
            key={value || "all"}
            type="button"
            aria-pressed={on}
            onClick={() => set(key, value)}
            className={`min-h-9 px-3 rounded-lg border text-sm cursor-pointer ${on ? "bg-acs text-ac border-ac" : "border-bd bg-sf text-tx hover:bg-sf2"}`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );

  const select = (id: string, key: string, label: string, options: [string, string][]) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      <select id={id} value={params.get(key) ?? ""} onChange={(e) => set(key, e.target.value)} className={selectCls}>
        <option value="">Any</option>
        {options.map(([v, l]) => (
          <option key={v} value={v}>{l}</option>
        ))}
      </select>
    </div>
  );

  const formatOptions = formats.map((f): [string, string] => [f.id, f.name]);

  return (
    <aside aria-label="Filters" className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="cat-q" className="text-sm font-medium">Search</label>
        <input id="cat-q" type="search" value={q} onChange={(e) => typeQ(e.target.value)} placeholder="Name, task or format" className={selectCls} />
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="more-filters"
        onClick={() => setOpen(!open)}
        className="lg:hidden min-h-11 px-4 rounded-xl border border-bd bg-sf font-medium cursor-pointer flex items-center justify-between"
      >
        <span>{active ? `Filters (${active})` : "Filters and sorting"}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={open ? "rotate-180" : ""}><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <div id="more-filters" className={`${open ? "grid sm:grid-cols-2" : "hidden"} gap-4 lg:flex lg:flex-col`}>
        <fieldset className="flex flex-col gap-1.5 border-0 p-0 m-0">
          <legend className="text-sm font-medium mb-1.5">Badge</legend>
          {pills("badge", [["", "All"], ["complete", "Complete"], ...(showReady ? [["ready", "Pipeline-ready"] as [string, string]] : [])])}
        </fieldset>
        <fieldset className="flex flex-col gap-1.5 border-0 p-0 m-0">
          <legend className="text-sm font-medium mb-1.5">Data type</legend>
          {pills("type", [["", "All"], ...DATA_TYPES.map((d): [string, string] => [d, d])])}
        </fieldset>
        {select("cat-in", "input", "Reads (input format)", formatOptions)}
        {select("cat-out", "output", "Writes (output format)", formatOptions)}
        {select("cat-lang", "language", "Language", languages.map((l): [string, string] => [l, l]))}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cat-sort" className="text-sm font-medium">Sort by</label>
          <select id="cat-sort" value={params.get("sort") ?? ""} onChange={(e) => set("sort", e.target.value)} className={selectCls}>
            <option value="">Best documented</option>
            <option value="name">Name</option>
          </select>
        </div>
        <button
          type="button"
          onClick={() => {
            clearTimeout(timer.current);
            setQ("");
            router.replace(pathname, { scroll: false });
          }}
          className="self-start text-sm text-ac underline cursor-pointer"
        >
          Clear filters
        </button>
      </div>
    </aside>
  );
}
