import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui";
import { ToolCatalog } from "@/components/ToolCatalog";
import { tools } from "@/lib/catalog";

export const metadata: Metadata = { title: "Tool catalog" };

export default function ToolsPage() {
  return (
    <>
      <PageHeader eyebrow={`${tools.length} tools`} title="Tool catalog">
        <p className="m-0 text-mu max-w-2xl">Filter by data type and by the file formats a tool reads or writes.</p>
      </PageHeader>
      <Suspense fallback={<p className="mx-auto max-w-7xl px-4 sm:px-8 py-8 text-mu">Loading the catalog…</p>}>
        <ToolCatalog />
      </Suspense>
    </>
  );
}
