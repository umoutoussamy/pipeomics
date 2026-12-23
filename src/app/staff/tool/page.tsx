import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CorrectionForm } from "@/components/account/forms";
import { StaffShell } from "@/components/account/Shells";
import { Card } from "@/components/ui";
import { ACCOUNTS_ENABLED } from "@/lib/auth-config";
import { searchCatalog } from "@/lib/full-catalog";
import type { Correction } from "@/lib/corrections";
import { requireStaff } from "@/lib/server/accounts";
import { editableTool, readCorrection } from "@/lib/server/corrections";

export const metadata: Metadata = { title: "Correct a page" };

export default function CorrectPage(props: PageProps<"/staff/tool">) {
  if (!ACCOUNTS_ENABLED) notFound();
  return <Suspense><Correct {...props} /></Suspense>;
}

async function Correct({ searchParams }: PageProps<"/staff/tool">) {
  const { id, q } = await searchParams;
  const tool = typeof id === "string" ? editableTool(id) : null;
  const user = await requireStaff(typeof id === "string" ? `/staff/tool?id=${encodeURIComponent(id)}` : "/staff/tool");
  if (typeof id === "string" && tool) {
    // Only what the form shows goes to the browser.
    const original: Correction = Object.fromEntries(tool.allowed.map((f) => [f, tool.original[f]]));
    return (
      <StaffShell title={`Correct ${tool.name}`} role={user.role}>
        <p className="m-0 text-mu">
          <Link className="link" href={`/tools/${encodeURIComponent(id)}`}>See the public page</Link>. Your correction is published at once and written in the activity log.
          {!tool.allowed.includes("inputs") && " The formats of this tool drive the builder, so they can only be changed in the code."}
        </p>
        <Card><CorrectionForm key={id} toolId={id} allowed={tool.allowed} original={original} current={(await readCorrection(id)) ?? {}} /></Card>
      </StaffShell>
    );
  }
  const search = typeof q === "string" ? q.trim() : "";
  const found = search ? searchCatalog({ q: search }).rows : [];
  return (
    <StaffShell title="Correct a page" role={user.role}>
      <Form action="/staff/tool" className="flex flex-wrap gap-2">
        <input type="search" name="q" defaultValue={search} aria-label="Name of the tool" placeholder="Name of the tool" className="h-11 px-3 rounded-xl border border-bd bg-sf flex-1 min-w-52 max-w-md" />
        <button className="min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold cursor-pointer">Search</button>
      </Form>
      {search && found.length === 0 && <p className="m-0 text-mu">No tool matches “{search}”.</p>}
      {found.length > 0 && (
        <ul className="list-none m-0 p-0 grid gap-2">
          {found.map((r) => (
            <li key={r.id}>
              <Link href={`/staff/tool?id=${encodeURIComponent(r.id)}`} className="flex flex-col bg-sf border border-bd rounded-xl px-4 py-3 hover:border-ac">
                <span className="font-semibold">{r.name}</span>
                {r.summary && <span className="text-sm text-mu line-clamp-1">{r.summary}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </StaffShell>
  );
}
