import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Pages, pageNumber, When } from "@/components/account/staff-ui";
import { StaffShell } from "@/components/account/Shells";
import { Card } from "@/components/ui";
import { changeReportAction } from "@/lib/actions";
import { ACCOUNTS_ENABLED } from "@/lib/auth-config";
import { requireStaff } from "@/lib/server/accounts";
import { editableTool } from "@/lib/server/corrections";
import { listReports, REPORT_KINDS, STAFF_PAGE_SIZE, type Report, type ReportStatus } from "@/lib/server/staff";

export const metadata: Metadata = { title: "Reports" };

const TABS: { status: ReportStatus; label: string }[] = [
  { status: "open", label: "To handle" },
  { status: "resolved", label: "Resolved" },
  { status: "dismissed", label: "Dismissed" },
];

export default function ReportsPage(props: PageProps<"/staff">) {
  if (!ACCOUNTS_ENABLED) notFound();
  return <Suspense><Reports {...props} /></Suspense>;
}

async function Reports({ searchParams }: PageProps<"/staff">) {
  const user = await requireStaff("/staff");
  const params = await searchParams;
  const status = TABS.find((t) => t.status === params.status)?.status ?? "open";
  const page = pageNumber(params.page);
  const { rows, total } = await listReports(status, page);
  return (
    <StaffShell title="Reports" role={user.role}>
      <nav aria-label="Status" className="flex flex-wrap gap-1">
        {TABS.map((t) => (
          <Link
            key={t.status}
            href={`/staff?status=${t.status}`}
            aria-current={t.status === status ? "page" : undefined}
            className={`inline-flex items-center min-h-10 px-3 rounded-lg font-medium ${t.status === status ? "bg-sf2 text-tx" : "text-mu hover:text-tx"}`}
          >
            {t.label}
          </Link>
        ))}
      </nav>
      {rows.length === 0 && <p className="m-0 text-mu">{status === "open" ? "Nothing to handle." : "No report here."}</p>}
      {rows.map((r) => <ReportCard key={r.id} r={r} />)}
      <Pages page={page} total={total} size={STAFF_PAGE_SIZE} href={(p) => `/staff?status=${status}&page=${p}`} />
    </StaffShell>
  );
}

function ReportCard({ r }: { r: Report }) {
  const id = encodeURIComponent(r.tool_id);
  const next: { status: ReportStatus; label: string }[] =
    r.status === "open" ? [{ status: "resolved", label: "Mark as resolved" }, { status: "dismissed", label: "Dismiss" }] : [{ status: "open", label: "Reopen" }];
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Link href={`/tools/${id}`} className="font-display text-lg font-semibold hover:text-ac break-words">{editableTool(r.tool_id)?.name ?? r.tool_id}</Link>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-ors text-or">{REPORT_KINDS[r.kind]}</span>
        <span className="sm:ml-auto"><When date={r.created_at} /></span>
      </div>
      <p className="m-0 whitespace-pre-wrap break-words">{r.message}</p>
      <p className="m-0 text-sm text-mu break-all">From {r.reporter ?? "a deleted account"}</p>
      <div className="flex flex-wrap gap-2">
        <Link href={`/staff/tool?id=${id}`} className="inline-flex items-center min-h-10 px-3.5 rounded-xl bg-ac text-sf font-semibold text-sm">Correct the page</Link>
        {next.map((n) => (
          <form key={n.status} action={changeReportAction}>
            <input type="hidden" name="id" value={r.id} />
            <button name="status" value={n.status} className="min-h-10 px-3.5 rounded-xl border border-bd text-sm font-medium cursor-pointer hover:bg-sf2">{n.label}</button>
          </form>
        ))}
      </div>
    </Card>
  );
}
