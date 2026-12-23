import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ReportForm } from "@/components/account/forms";
import { Card, Container } from "@/components/ui";
import { ACCOUNTS_ENABLED } from "@/lib/auth-config";
import { isStaff, requireUser } from "@/lib/server/accounts";
import { editableTool } from "@/lib/server/corrections";
import { REPORT_KINDS } from "@/lib/server/staff";

export const metadata: Metadata = { title: "Report a problem" };

export default function ReportPage({ searchParams }: PageProps<"/report">) {
  if (!ACCOUNTS_ENABLED) notFound();
  return (
    <Container className="py-12 max-w-2xl flex flex-col gap-5">
      <h1 className="font-display text-4xl font-bold m-0">Report a problem</h1>
      <Suspense fallback={<p className="m-0 text-mu">Loading…</p>}>
        <Report searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

async function Report({ searchParams }: Pick<PageProps<"/report">, "searchParams">) {
  const { tool: id } = await searchParams;
  const tool = typeof id === "string" ? editableTool(id) : null;
  if (typeof id !== "string" || !tool) {
    return <p className="m-0">Open the page of a tool in the <Link className="link" href="/tools">catalog</Link>, then use its report link.</p>;
  }
  const user = await requireUser(`/report?tool=${encodeURIComponent(id)}`);
  return (
    <>
      <p className="m-0 text-mu">
        About the page of <Link className="link" href={`/tools/${encodeURIComponent(id)}`}>{tool.name}</Link>.
        {isStaff(user) && (
          <> You can also <Link className="link" href={`/staff/tool?id=${encodeURIComponent(id)}`}>correct it yourself</Link>.</>
        )}
      </p>
      <Card><ReportForm toolId={id} toolName={tool.name} kinds={REPORT_KINDS} /></Card>
    </>
  );
}
