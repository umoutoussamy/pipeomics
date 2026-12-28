"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { OTHER_TOPIC, pipelineTopics, resultKinds, startingData, type ResultKind } from "@/lib/data/pipeline-topics";

export interface PipelineRow {
  id: string;
  name: string;
  summary: string;
  topic: string;
  result?: ResultKind;
  youGet?: string;
  twoConditions: boolean;
  /** Format id of the starting data. */
  input: string;
  inputName: string;
  outputNames: string[];
  /** The shared steps, then one line per branch. */
  lines: { label: string; name: string; steps: string[]; joined?: boolean }[];
  stepCount: number;
  needs: string[];
}

const TOPICS = [...pipelineTopics, OTHER_TOPIC];
const topicName = (id: string) => TOPICS.find((t) => t.id === id)?.name ?? OTHER_TOPIC.name;
const TWO_CONDITIONS = "Two conditions to compare";
/** On a small screen, a long topic first shows this many pipelines. */
const FIRST = 5;

type Facet = "topic" | "data" | "result" | "compare";

interface Query {
  q: string;
  topic: string;
  data: string[];
  result: string[];
  compare: boolean;
  sort: string;
}

function readQuery(params: URLSearchParams): Query {
  const topic = params.get("topic") ?? "";
  return {
    q: params.get("q") ?? "",
    topic: TOPICS.some((t) => t.id === topic) ? topic : "",
    data: params.getAll("data"),
    result: params.getAll("result"),
    compare: params.get("compare") === "1",
    sort: params.get("sort") ?? "",
  };
}

/** `skip` leaves one filter out, to count what each of its choices would show. */
function matches(p: PipelineRow, query: Query, skip?: Facet): boolean {
  const text = [p.name, p.summary, p.youGet, p.inputName, ...p.outputNames, topicName(p.topic), ...p.lines.flatMap((l) => [...l.steps, l.label && l.name])].join(" ").toLowerCase();
  return (
    (skip === "topic" || !query.topic || p.topic === query.topic) &&
    (skip === "data" || !query.data.length || query.data.includes(p.input)) &&
    (skip === "result" || !query.result.length || (!!p.result && query.result.includes(p.result))) &&
    (skip === "compare" || !query.compare || p.twoConditions) &&
    query.q.toLowerCase().split(/\s+/).every((word) => text.includes(word))
  );
}

/** The filters live in the URL, so a filtered list can be shared. */
export function PipelineExplorer({ rows }: { rows: PipelineRow[] }) {
  return <PipelineList rows={rows} params={useSearchParams()} />;
}

/** Without `params`, the whole list: what the server sends before the browser reads the URL. */
export function PipelineList({ rows, params = new URLSearchParams() }: { rows: PipelineRow[]; params?: URLSearchParams }) {
  const url = params.toString();
  // The filters as shown. The URL follows a moment later, so it cannot drive the checkboxes directly.
  const [filters, setFilters] = useState(url);
  const [q, setQ] = useState(params.get("q") ?? "");
  const [lastUrl, setLastUrl] = useState(url);
  /** Our own changes that the URL has not caught up with yet. */
  const [pending, setPending] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const results = useRef<HTMLDivElement>(null);

  if (url !== lastUrl) {
    setLastUrl(url);
    const own = pending.indexOf(url);
    setPending(pending.slice(own + 1));
    // The URL changed from elsewhere (back button, link in the menu): follow it.
    if (own === -1) {
      setFilters(url);
      setQ(params.get("q") ?? "");
    }
  }
  useEffect(() => () => clearTimeout(timer.current), []);

  const query = { ...readQuery(new URLSearchParams(filters)), q: q.trim() };
  const shown = rows.filter((p) => matches(p, query));
  const count = (skip: Facet, test: (p: PipelineRow) => boolean) => rows.filter((p) => matches(p, query, skip) && test(p)).length;

  const update = (change: (next: URLSearchParams) => void, text = q) => {
    clearTimeout(timer.current);
    const next = new URLSearchParams(filters);
    if (text.trim()) next.set("q", text.trim());
    else next.delete("q");
    change(next);
    const search = next.toString();
    setFilters(search);
    if (search === new URLSearchParams(window.location.search).toString()) return;
    setPending((list) => [...list, search]);
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}`);
  };
  const set = (key: string, value: string) => update((next) => (value ? next.set(key, value) : next.delete(key)));
  const toggle = (key: string, value: string) => update((next) => (next.has(key, value) ? next.delete(key, value) : next.append(key, value)));
  const clear = (keys: string[], text: string) => {
    setQ(text);
    update((next) => keys.forEach((k) => next.delete(k)), text);
  };
  // The list filters at once; the URL waits, because browsers limit how often it can change.
  const type = (value: string) => {
    setQ(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => update(() => {}, value), 300);
  };

  const showResults = () => {
    const el = results.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView();
  };
  const pickTopic = (id: string, button: HTMLElement) => {
    set("topic", id);
    const nav = button.parentElement!;
    nav.scrollTo({ left: button.offsetLeft - (nav.clientWidth - button.offsetWidth) / 2 });
    showResults();
  };

  const inputs = [...new Map(rows.map((p) => [p.input, startingData[p.input] ?? p.inputName]))];
  const kinds = Object.entries(resultKinds).filter(([kind]) => rows.some((p) => p.result === kind));
  const active = [
    ...inputs.filter(([id]) => query.data.includes(id)).map(([id, label]) => ({ key: "data", value: id, label })),
    ...kinds.filter(([id]) => query.result.includes(id)).map(([id, label]) => ({ key: "result", value: id, label })),
    ...(query.compare ? [{ key: "compare", value: "1", label: TWO_CONDITIONS }] : []),
  ];

  const check = (key: string, value: string, label: string, n: number, on: boolean) => (
    <label key={value} className={`flex items-center gap-2.5 min-h-10 lg:min-h-9 cursor-pointer ${n || on ? "" : "text-mu"}`}>
      <input type="checkbox" checked={on} onChange={() => toggle(key, value)} className="size-4.5 shrink-0 accent-ac" />
      <span className="flex-1">{label}</span>
      <span className="text-[13px] text-mu">{n}</span>
    </label>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 pt-4 pb-14 lg:pt-8 flex flex-col gap-3 lg:grid lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-8 lg:items-start">
      {/* On a small screen the two columns dissolve, and `order` puts the search first. */}
      <div className="contents lg:flex lg:flex-col lg:gap-5">
        <nav
          aria-label="Topics"
          className="order-2 max-lg:sticky max-lg:top-0 max-lg:z-10 bg-bg max-lg:-mx-4 max-lg:sm:-mx-8 max-lg:px-4 max-lg:sm:px-8 max-lg:py-2 max-lg:overflow-x-auto [scrollbar-width:none] flex gap-2 lg:flex-col lg:gap-0.5"
        >
          {[{ id: "", name: "All topics" }, ...TOPICS.filter((t) => rows.some((p) => p.topic === t.id))].map((t) => {
            const on = query.topic === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={(e) => pickTopic(t.id, e.currentTarget)}
                className={`shrink-0 min-h-11 lg:min-h-10 px-3.5 lg:px-3 rounded-full lg:rounded-lg border lg:border-transparent font-medium text-left flex items-center justify-between gap-2 cursor-pointer ${on ? "bg-acs text-ac border-ac" : "bg-sf lg:bg-transparent border-bd hover:bg-sf2"}`}
              >
                {t.name}
                <span className={`text-[13px] ${on ? "" : "text-mu"}`}>{count("topic", (p) => !t.id || p.topic === t.id)}</span>
              </button>
            );
          })}
        </nav>
        <div id="pipeline-filters" className={`order-4 bg-sf border border-bd rounded-2xl p-4 flex-col gap-4 lg:flex ${open ? "flex" : "hidden"}`}>
          <fieldset className="border-0 p-0 m-0">
            <legend className="font-semibold p-0 mb-1">Your data</legend>
            {inputs.map(([id, label]) => check("data", id, label, count("data", (p) => p.input === id), query.data.includes(id)))}
          </fieldset>
          <fieldset className="border-0 p-0 m-0">
            <legend className="font-semibold p-0 mb-1">What you get</legend>
            {kinds.map(([id, label]) => check("result", id, label, count("result", (p) => p.result === id), query.result.includes(id)))}
          </fieldset>
          <fieldset className="border-0 p-0 m-0">
            <legend className="font-semibold p-0 mb-1">Your experiment</legend>
            {check("compare", "1", TWO_CONDITIONS, count("compare", (p) => p.twoConditions), query.compare)}
          </fieldset>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              results.current?.scrollIntoView();
            }}
            className="lg:hidden min-h-11 rounded-xl bg-ac text-sf font-semibold cursor-pointer"
          >
            Show {shown.length} {shown.length === 1 ? "pipeline" : "pipelines"}
          </button>
        </div>
      </div>

      <div className="contents lg:flex lg:flex-col lg:gap-4 min-w-0">
        <div className="order-1 relative">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="var(--mu)" strokeWidth="1.8" aria-hidden="true" className="absolute left-3.5 top-3.5">
            <circle cx="9" cy="9" r="6" />
            <path d="M14 14l4 4" />
          </svg>
          <input
            type="search"
            aria-label="Search pipelines"
            value={q}
            onChange={(e) => type(e.target.value)}
            placeholder="Search: a goal, a tool, a format"
            className="w-full h-12 pl-10.5 pr-3 rounded-xl border border-bd bg-sf text-tx text-base"
          />
        </div>
        <div className="order-3 flex flex-wrap items-center gap-2">
          <p className="m-0 flex-1 font-semibold" aria-live="polite">
            {shown.length === rows.length ? `${rows.length} pipelines` : `${shown.length} of ${rows.length} pipelines`}
          </p>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="pipeline-filters"
            onClick={() => setOpen(!open)}
            className="lg:hidden min-h-11 px-3 rounded-xl border border-bd bg-sf font-medium cursor-pointer"
          >
            {active.length ? `Filters (${active.length})` : "Filters"}
          </button>
          <label className="flex items-center gap-2">
            <span className="max-lg:sr-only text-mu">Sort</span>
            <select value={query.sort} onChange={(e) => set("sort", e.target.value)} className="h-11 px-3 rounded-xl border border-bd bg-sf text-tx text-base font-medium">
              <option value="">By topic</option>
              <option value="name">Name, A to Z</option>
              <option value="short">Fewest steps</option>
              <option value="long">Most steps</option>
            </select>
          </label>
        </div>
        {active.length > 0 && (
          <div className="order-5 flex flex-wrap items-center gap-2">
            {active.map((f) => (
              <button
                key={f.key + f.value}
                type="button"
                aria-label={`Remove filter: ${f.label}`}
                onClick={() => toggle(f.key, f.value)}
                className="min-h-9 px-3 rounded-full border border-ac bg-acs text-ac cursor-pointer"
              >
                {f.label} ×
              </button>
            ))}
            <button type="button" onClick={() => clear(["data", "result", "compare"], q)} className="min-h-9 px-2 text-ac underline cursor-pointer">
              Clear all
            </button>
          </div>
        )}
        <div ref={results} className="order-6 scroll-mt-20 lg:scroll-mt-4 flex flex-col gap-7">
          {shown.length === 0 ? (
            <div className="bg-sf border border-bd rounded-2xl px-5 py-8 flex flex-col items-center gap-4 text-center">
              <p className="m-0">
                No ready-made pipeline matches. Remove a filter, or <Link className="link" href="/builder">build your own</Link>.
              </p>
              <button type="button" onClick={() => clear(["topic", "data", "result", "compare"], "")} className="min-h-11 px-4 rounded-xl border border-bd font-medium cursor-pointer hover:bg-sf2">
                Clear search and filters
              </button>
            </div>
          ) : query.sort ? (
            <ul className="list-none m-0 p-0 bg-sf border border-bd rounded-2xl overflow-hidden divide-y divide-bd">
              {sorted(shown, query.sort).map((p) => (
                <Row key={p.id} p={p} showTopic />
              ))}
            </ul>
          ) : (
            TOPICS.map((t) => {
              const list = shown.filter((p) => p.topic === t.id);
              if (list.length === 0) return null;
              const cut = !query.topic && !query.q && list.length > FIRST + 1 && !expanded.includes(t.id);
              return (
                <section key={t.id} aria-labelledby={`topic-${t.id}`}>
                  <h2 id={`topic-${t.id}`} className="font-display text-xl font-semibold m-0">
                    {t.name} <span className="font-sans text-sm font-medium text-mu ml-1">{list.length}</span>
                  </h2>
                  <p className="m-0 mt-0.5 mb-2.5 text-mu">{t.summary}</p>
                  <div className="bg-sf border border-bd rounded-2xl overflow-hidden">
                    <ul className="list-none m-0 p-0 divide-y divide-bd">
                      {list.map((p, i) => (
                        <Row key={p.id} p={p} hidden={cut && i >= FIRST} />
                      ))}
                    </ul>
                    {cut && (
                      <button type="button" onClick={() => setExpanded([...expanded, t.id])} className="lg:hidden w-full min-h-12 border-t border-bd text-ac font-semibold cursor-pointer">
                        Show {list.length - FIRST} more
                      </button>
                    )}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

function sorted(rows: PipelineRow[], sort: string): PipelineRow[] {
  const byName = (a: PipelineRow, b: PipelineRow) => a.name.localeCompare(b.name, "en");
  if (sort === "short") return rows.toSorted((a, b) => a.stepCount - b.stepCount || byName(a, b));
  if (sort === "long") return rows.toSorted((a, b) => b.stepCount - a.stepCount || byName(a, b));
  return rows.toSorted(byName);
}

function Row({ p, showTopic = false, hidden = false }: { p: PipelineRow; showTopic?: boolean; hidden?: boolean }) {
  const branches = p.lines.filter((l) => l.label.length === 1).length;
  const line = [showTopic && topicName(p.topic), p.youGet && `You get: ${p.youGet}`].filter(Boolean).join(" · ");
  return (
    <li className={hidden ? "max-lg:hidden" : undefined}>
      <details className="group">
        <summary className="relative list-none [&::-webkit-details-marker]:hidden cursor-pointer hover:bg-sf2 group-open:bg-sf2 -outline-offset-2 pl-4 pr-11 py-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 md:grid md:grid-cols-[minmax(0,1fr)_240px_145px]">
          <span className="max-md:w-full">
            <span className="block font-semibold leading-snug">{p.name}</span>
            {line && <span className="block text-sm text-mu">{line}</span>}
          </span>
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="chip">{p.inputName}</span>
            <span aria-hidden="true">→</span>
            <span className="sr-only">to</span>
            {p.outputNames.map((name) => <span key={name} className="chip chip-on">{name}</span>)}
          </span>
          <span className="whitespace-nowrap flex items-center gap-2 text-[13px] text-mu">
            {branches > 0 ? <BranchDots n={branches} /> : <StepDots n={p.stepCount} />}
            {branches > 0 ? `${branches} branches` : `${p.stepCount} ${p.stepCount === 1 ? "step" : "steps"}`}
          </span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--mu)" strokeWidth="2.5" aria-hidden="true" className="absolute right-4 top-4 md:top-[calc(50%-8px)] group-open:rotate-180">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </summary>
        <div className="px-4 pt-3.5 pb-5 flex flex-col gap-3.5">
          <p className="m-0 max-w-2xl">{p.summary}</p>
          {p.lines.map((l) => (l.steps.length > 0 || l.label || l.joined) && (
            <div key={l.joined ? "join" : l.label} className={l.label ? `border-l-2 border-bd pl-3 ${l.label.length > 1 ? "ml-6" : "ml-1"}` : undefined}>
              {l.joined && !l.label && <p className="m-0 text-sm font-semibold">Then, the branches join: {l.name.toLowerCase()}</p>}
              {l.label && <p className="m-0 mb-1.5 text-sm font-semibold"><span className="font-mono text-ac">{l.label}</span> {l.name}</p>}
              <ol aria-label={l.label ? `Steps of branch ${l.label}` : "Steps"} className="list-none m-0 p-0 flex flex-wrap items-center gap-x-1.5 gap-y-2">
                {l.steps.map((s, i) => (
                  <li key={i} className="flex items-center gap-1.5 text-mu">
                    {i > 0 && <span aria-hidden="true">→</span>}
                    <span className="px-2.5 py-1 rounded-lg border border-bd text-sm font-semibold text-tx">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
          {p.needs.length > 0 && (
            <div>
              <p className="m-0 font-semibold">Besides your data, you need</p>
              <ul className="list-disc m-0 mt-1 pl-5 text-mu">
                {p.needs.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-wrap gap-2.5">
            <Link href={`/builder?template=${p.id}`} prefetch={false} className="inline-flex items-center min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold hover:opacity-90">
              Open in the builder
            </Link>
            <Link href={`/pipelines/${p.id}`} prefetch={false} className="inline-flex items-center min-h-11 px-4 rounded-xl border border-bd font-semibold hover:border-ac">
              Full page
            </Link>
          </div>
        </div>
      </details>
    </li>
  );
}

/** One start, several results. */
function BranchDots({ n }: { n: number }) {
  const height = (n - 1) * 8 + 7;
  return (
    <svg width="35" height={height} aria-hidden="true" fill="var(--ac)" stroke="var(--ac)" strokeWidth="1.5" className="shrink-0">
      <circle cx="3.5" cy={height / 2} r="3.5" stroke="none" />
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <path d={`M3.5 ${height / 2}H17V${3.5 + i * 8}H31`} fill="none" />
          <circle cx="31" cy={3.5 + i * 8} r="3" stroke="none" />
        </g>
      ))}
    </svg>
  );
}

/** The length of a pipeline at a glance. */
function StepDots({ n }: { n: number }) {
  return (
    <svg width={n * 14 - 7} height="7" aria-hidden="true" fill="var(--ac)" stroke="var(--ac)" strokeWidth="1.5">
      <path d={`M3.5 3.5h${(n - 1) * 14}`} />
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={3.5 + i * 14} cy="3.5" r="3.5" stroke="none" />
      ))}
    </svg>
  );
}
