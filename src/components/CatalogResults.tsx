import Link from "next/link";
import { formats, getFormat } from "@/lib/catalog";
import { isComplete, searchCatalog, type CatalogRow } from "@/lib/full-catalog";
import { isPipelineReady } from "@/lib/data/pipeline-ready";
import { CompleteBadge, MISSING_LABEL, ReadyBadge, WarningBadge } from "./badges";
import { Arrow, FormatChip } from "./ui";

type Params = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export async function CatalogResults({ searchParams }: { searchParams: Promise<Params> }) {
  const p = await searchParams;
  const q = one(p.q);
  const query = { q, type: one(p.type), input: one(p.input), output: one(p.output), language: one(p.language), badge: one(p.badge), sort: one(p.sort) };
  const { total, page, pages, rows } = searchCatalog({ ...query, page: Number(one(p.page)) || 1 });
  const needle = q.trim().toLowerCase();
  const formatHits = needle ? formats.filter((f) => f.name.toLowerCase().includes(needle) || f.extensions.some((e) => e.includes(needle))) : [];

  const href = (n: number) => {
    const s = new URLSearchParams(Object.entries(query).filter(([, v]) => v));
    if (n > 1) s.set("page", String(n));
    return `/tools${s.size ? `?${s}` : ""}`;
  };

  return (
    <section aria-label="Results" className="flex flex-col gap-4 min-w-0">
      <p className="m-0 text-mu" aria-live="polite">
        {total.toLocaleString("en")} {total === 1 ? "tool" : "tools"}
      </p>
      {formatHits.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm text-mu">
          Matching formats:
          {formatHits.map((f) => (
            <FormatChip key={f.id} id={f.id} />
          ))}
        </div>
      )}
      <ul className="list-none m-0 p-0 grid gap-3">
        {rows.map((t) => (
          <li key={t.id}>
            <ResultCard t={t} />
          </li>
        ))}
      </ul>
      {total === 0 && <p className="text-mu">No tool matches these filters yet.</p>}
      {pages > 1 && (
        <nav aria-label="Pages" className="flex items-center justify-between gap-3 text-sm">
          {page > 1 ? <Link className="link" href={href(page - 1)}>Previous</Link> : <span />}
          <span className="text-mu">Page {page} of {pages.toLocaleString("en")}</span>
          {page < pages ? <Link className="link" href={href(page + 1)}>Next</Link> : <span />}
        </nav>
      )}
    </section>
  );
}

function ResultCard({ t }: { t: CatalogRow }) {
  const facts = [t.topics?.[0], t.languages?.slice(0, 2).join(", "), t.license].filter(Boolean).join(" · ");
  return (
    <div className="relative bg-sf border border-bd rounded-2xl p-5 text-tx flex flex-col gap-2 hover:border-ac transition-colors">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex flex-wrap items-center gap-2 min-w-0">
          <Link href={`/tools/${encodeURIComponent(t.id)}`} prefetch={false} className="card-link font-display text-lg font-semibold break-words min-w-0">{t.name}</Link>
          {isPipelineReady(t.id) && <ReadyBadge id={t.id} />}
          {isComplete(t) && <CompleteBadge />}
          {t.warn && <WarningBadge />}
          {t.origin === "Publication" && <span className="text-xs text-mu border border-bd rounded-md px-2 py-0.5">Found in a publication</span>}
        </span>
        <span className="text-xs text-mu break-words min-w-0">{facts}</span>
      </div>
      {t.summary && <span className="text-mu text-sm break-words">{t.summary}</span>}
      {(t.inputs?.length || t.outputs?.length) ? (
        <span className="flex flex-wrap items-center gap-1.5">
          <Formats list={t.inputs} />
          <Arrow />
          <Formats list={t.outputs} on />
        </span>
      ) : null}
      {!isComplete(t) && <span className="text-xs text-mu">Not documented yet: {t.missing!.map((m) => MISSING_LABEL[m]).join(", ")}</span>}
    </div>
  );
}

function Formats({ list = [], on = false }: { list?: string[]; on?: boolean }) {
  if (list.length === 0) return <span className="text-xs text-mu">unknown</span>;
  return (
    <>
      {list.slice(0, 6).map((f) => (getFormat(f) ? <FormatChip key={f} id={f} on={on} link={false} /> : <span key={f} className={`chip${on ? " chip-on" : ""}`}>{f}</span>))}
      {list.length > 6 && <span className="text-xs text-mu">+{list.length - 6}</span>}
    </>
  );
}
