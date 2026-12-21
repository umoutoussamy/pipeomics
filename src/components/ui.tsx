import Link from "next/link";
import type { ReactNode } from "react";
import { formatName } from "@/lib/catalog";

export function ProBadge() {
  return <span className="text-[11px] font-semibold px-1.5 py-px rounded-[5px] bg-ors text-or">PRO</span>;
}

export function Arrow() {
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="var(--mu)" strokeWidth="1.6" aria-hidden="true" className="shrink-0">
      <path d="M0 6h20M15 1l5 5-5 5" />
    </svg>
  );
}

export function FormatChip({ id, on = false, link = true }: { id: string; on?: boolean; link?: boolean }) {
  const cls = `chip${on ? " chip-on" : ""}`;
  if (!link) return <span className={cls}>{formatName(id)}</span>;
  return (
    <Link href={`/formats/${id}`} className={cls}>
      {formatName(id)}
    </Link>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`bg-sf border border-bd rounded-2xl p-5 ${className}`}>{children}</div>;
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <section className="border-b border-bd bg-sf">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-10 flex flex-col gap-3">
        {eyebrow && <span className="font-mono text-[13px] text-ac">{eyebrow}</span>}
        <h1 className="font-display text-4xl sm:text-[44px] leading-tight font-bold m-0">{title}</h1>
        {children}
      </div>
    </section>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 sm:px-8 ${className}`}>{children}</div>;
}

export function SectionTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="font-display text-2xl font-semibold m-0 mb-4">
      {children}
    </h2>
  );
}
