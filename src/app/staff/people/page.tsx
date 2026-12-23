import type { Metadata } from "next";
import Form from "next/form";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Pages, pageNumber, When } from "@/components/account/staff-ui";
import { StaffShell } from "@/components/account/Shells";
import { Card } from "@/components/ui";
import { changeRoleAction } from "@/lib/actions";
import { ACCOUNTS_ENABLED } from "@/lib/auth-config";
import { requireStaff, type Role } from "@/lib/server/accounts";
import { listPeople, STAFF_PAGE_SIZE } from "@/lib/server/staff";

export const metadata: Metadata = { title: "People" };

const ROLES: Record<Role, string> = { user: "User", moderator: "Moderator", admin: "Admin" };

export default function PeoplePage(props: PageProps<"/staff/people">) {
  if (!ACCOUNTS_ENABLED) notFound();
  return <Suspense><People {...props} /></Suspense>;
}

async function People({ searchParams }: PageProps<"/staff/people">) {
  const user = await requireStaff("/staff/people");
  const params = await searchParams;
  const search = typeof params.q === "string" ? params.q.trim().slice(0, 200) : "";
  const page = pageNumber(params.page);
  const { rows, total } = await listPeople(search, page);
  return (
    <StaffShell title="People" role={user.role}>
      <p className="m-0 text-mu">
        {total} {total === 1 ? "account" : "accounts"}{search && ` matching “${search}”`}. Saved pipelines are private and are not shown here.
      </p>
      <Form action="/staff/people" className="flex flex-wrap gap-2">
        <input type="search" name="q" defaultValue={search} aria-label="Search people" placeholder="Name, email or organisation" className="h-11 px-3 rounded-xl border border-bd bg-sf flex-1 min-w-52 max-w-md" />
        <button className="min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold cursor-pointer">Search</button>
      </Form>
      {rows.map((p) => (
        <Card key={p.id} className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex flex-col min-w-0 flex-1 basis-60">
            <span className="font-semibold break-words">{p.name || "No name"}</span>
            <span className="text-sm break-all">{p.email}</span>
            {p.organisation && <span className="text-sm text-mu break-words">{p.organisation}</span>}
            <span className="text-xs text-mu">{p.plan === "pro" ? "Pro" : "Free"} plan, joined <When date={p.created_at} /></span>
          </div>
          {user.role === "admin" && p.id !== user.id ? (
            <form action={changeRoleAction} className="flex items-center gap-2">
              <input type="hidden" name="id" value={p.id} />
              <select key={p.role} name="role" defaultValue={p.role} aria-label={`Role of ${p.email}`} className="h-10 px-2 rounded-lg border border-bd bg-sf">
                {Object.entries(ROLES).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
              <button className="min-h-10 px-3.5 rounded-xl border border-bd text-sm font-medium cursor-pointer hover:bg-sf2">Change role</button>
            </form>
          ) : (
            <span className="text-sm font-medium">{ROLES[p.role]}{p.id === user.id && " (you)"}</span>
          )}
        </Card>
      ))}
      <Pages page={page} total={total} size={STAFF_PAGE_SIZE} href={(n) => `/staff/people?q=${encodeURIComponent(search)}&page=${n}`} />
    </StaffShell>
  );
}
