import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Pages, pageNumber, When } from "@/components/account/staff-ui";
import { StaffShell } from "@/components/account/Shells";
import { Card } from "@/components/ui";
import { ACCOUNTS_ENABLED } from "@/lib/auth-config";
import { requireStaff } from "@/lib/server/accounts";
import { listLog, STAFF_PAGE_SIZE, type LogEntry } from "@/lib/server/staff";

export const metadata: Metadata = { title: "Activity log" };

export default function LogPage(props: PageProps<"/staff/log">) {
  if (!ACCOUNTS_ENABLED) notFound();
  return <Suspense><Log {...props} /></Suspense>;
}

function sentence(e: LogEntry): string {
  switch (e.action) {
    case "tool_corrected": return `corrected the page “${e.target}”`;
    case "correction_removed": return `put the page “${e.target}” back to the catalog version`;
    case "report_resolved": return `resolved a report about “${e.target}”`;
    case "report_dismissed": return `dismissed a report about “${e.target}”`;
    case "report_open": return `reopened a report about “${e.target}”`;
    case "role_changed": return `changed the role of ${e.person ?? "a deleted account"} from ${e.details.before} to ${e.details.after}`;
    default: return `${e.action} ${e.target}`;
  }
}

async function Log({ searchParams }: PageProps<"/staff/log">) {
  const user = await requireStaff("/staff/log", true);
  const page = pageNumber((await searchParams).page);
  const { rows, total } = await listLog(page);
  return (
    <StaffShell title="Activity log" role={user.role}>
      <p className="m-0 text-mu">Every action of moderators and admins, most recent first.</p>
      {rows.length === 0 && <p className="m-0 text-mu">Nothing yet.</p>}
      {rows.map((e) => (
        <Card key={e.id} className="flex flex-col gap-1">
          <span className="break-words"><strong className="font-semibold">{e.actor ?? "Deleted account"}</strong> {sentence(e)}</span>
          <When date={e.created_at} />
          {(e.action === "tool_corrected" || e.action === "correction_removed") && (
            <details className="text-sm">
              <summary className="cursor-pointer text-ac">Before and after</summary>
              <pre className="m-0 mt-2 p-3 rounded-lg bg-sf2 text-xs whitespace-pre-wrap break-words">{JSON.stringify(e.details, null, 2)}</pre>
            </details>
          )}
        </Card>
      ))}
      <Pages page={page} total={total} size={STAFF_PAGE_SIZE} href={(p) => `/staff/log?page=${p}`} />
    </StaffShell>
  );
}
