import Link from "next/link";

const formatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });

export function When({ date }: { date: Date }) {
  return <time dateTime={date.toISOString()} className="text-xs text-mu whitespace-nowrap">{formatter.format(date)} UTC</time>;
}

export const pageNumber = (value: unknown) => Math.min(Math.max(1, Math.floor(Number(value)) || 1), 100_000);

export function Pages({ page, total, size, href }: { page: number; total: number; size: number; href: (page: number) => string }) {
  const last = Math.max(1, Math.ceil(total / size));
  if (last === 1 && page === 1) return null;
  return (
    <nav aria-label="Pages" className="flex items-center gap-4 text-sm">
      {page > 1 && <Link className="link" href={href(page - 1)}>Previous</Link>}
      <span className="text-mu">Page {page} of {last}</span>
      {page < last && <Link className="link" href={href(page + 1)}>Next</Link>}
    </nav>
  );
}
