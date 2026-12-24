import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui";
import { CatalogFilters } from "@/components/CatalogFilters";
import { CatalogResults } from "@/components/CatalogResults";
import { CompleteBadge, ReadyBadge } from "@/components/badges";
import { catalogLanguages, catalogStats } from "@/lib/full-catalog";

export const metadata: Metadata = { title: "Tool catalog" };

export default function ToolsPage({ searchParams }: PageProps<"/tools">) {
  const { total, complete, ready } = catalogStats();
  return (
    <>
      <PageHeader eyebrow={`${total.toLocaleString("en")} tools`} title="Tool catalog">
        <p className="m-0 text-mu max-w-2xl">Filter by data type and by the file formats a tool reads or writes. The best documented tools come first.</p>
        <ul className="list-none m-0 p-0 hidden lg:flex flex-col gap-2 text-sm text-mu">
          <li className="flex flex-wrap items-center gap-2">
            <CompleteBadge /> Install, license, input and output formats, and article are all documented ({complete.toLocaleString("en")} tools).
          </li>
          <li className="flex flex-wrap items-center gap-2">
            <ReadyBadge /> We ran the tool ourselves and checked what came out ({ready === 0 ? "none yet, testing has not started" : `${ready.toLocaleString("en")} tools`}). <Link className="link" href="/how-we-test">How we test tools</Link>
          </li>
        </ul>
      </PageHeader>
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-5 lg:py-8 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <Suspense fallback={<div />}>
          <CatalogFilters languages={catalogLanguages()} showReady={ready > 0} />
        </Suspense>
        <Suspense fallback={<p className="m-0 text-mu">Loading the catalog…</p>}>
          <CatalogResults searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}
