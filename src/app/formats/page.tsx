import type { Metadata } from "next";
import Link from "next/link";
import { formats } from "@/lib/catalog";
import { countByFormat } from "@/lib/full-catalog";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "File formats" };

export default function FormatsPage() {
  return (
    <>
      <PageHeader eyebrow={`${formats.length} formats`} title="File formats">
        <p className="m-0 text-mu max-w-2xl">What each format contains, and which tools read or write it.</p>
      </PageHeader>
      <Container className="py-8">
        <ul className="list-none m-0 p-0 grid gap-4 grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
          {formats.map((f) => (
            <li key={f.id}>
              <Link href={`/formats/${f.id}`} className="h-full bg-sf border border-bd rounded-2xl p-5 text-tx flex flex-col gap-2 hover:border-ac transition-colors">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-lg font-semibold">{f.name}</span>
                  <span className="font-mono text-xs text-mu">{f.extensions.slice(0, 2).join(" ")}</span>
                </span>
                <span className="text-mu text-sm flex-1">{f.summary}</span>
                <span className="text-xs text-mu">
                  Read by {countByFormat(f.id).reads} · written by {countByFormat(f.id).writes} tools
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
