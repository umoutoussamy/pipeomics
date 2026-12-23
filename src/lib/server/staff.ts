import "server-only";
import type { Plan, Role } from "./accounts";
import { query, transaction } from "./db";

export const STAFF_PAGE_SIZE = 50;
export const REPORT_KINDS = { wrong: "Something is wrong", missing: "Something is missing", link: "A link is broken", other: "Something else" } as const;
export type ReportKind = keyof typeof REPORT_KINDS;
export type ReportStatus = "open" | "resolved" | "dismissed";

export interface Report {
  id: string;
  tool_id: string;
  kind: ReportKind;
  message: string;
  status: ReportStatus;
  created_at: Date;
  reporter: string | null;
}

const offset = (page: number) => (Math.max(1, page) - 1) * STAFF_PAGE_SIZE;

export async function listReports(status: ReportStatus, page: number): Promise<{ rows: Report[]; total: number }> {
  const rows = await query<Report>(
    `select r.id, r.tool_id, r.kind, r.message, r.status, r.created_at, u.email as reporter
     from reports r left join users u on u.id = r.reporter_id
     where r.status = $1 order by r.created_at desc, r.id desc limit ${STAFF_PAGE_SIZE} offset $2`,
    [status, offset(page)],
  );
  const [{ total }] = await query<{ total: number }>("select count(*)::int as total from reports where status = $1", [status]);
  return { rows, total };
}

/** Returns false when this person already sent many reports today. */
export async function createReport(userId: string, toolId: string, kind: ReportKind, message: string): Promise<boolean> {
  const rows = await query(
    `insert into reports (tool_id, kind, message, reporter_id)
     select $1, $2, $3, $4 where (select count(*) from reports where reporter_id = $4 and created_at > now() - interval '1 day') < 20
     returning id`,
    [toolId, kind, message, userId],
  );
  return rows.length > 0;
}

export async function changeReport(actorId: string, id: string, status: ReportStatus): Promise<void> {
  await transaction(async (q) => {
    const [r] = await q<{ tool_id: string }>(
      "update reports set status = $2, handled_at = case when $2 = 'open' then null else now() end where id = $1 and status <> $2 returning tool_id",
      [id, status],
    );
    if (!r) return;
    await q("insert into staff_log (actor_id, action, target, details) values ($1, $2, $3, $4)", [actorId, `report_${status}`, r.tool_id, JSON.stringify({ report: id })]);
  });
}

export interface Person {
  id: string;
  name: string;
  email: string;
  organisation: string;
  role: Role;
  plan: Plan;
  created_at: Date;
}

/** Who people are, never what they built: moderators and admins do not see pipelines here. */
export async function listPeople(search: string, page: number): Promise<{ rows: Person[]; total: number }> {
  const where = "$1 = '' or strpos(lower(email), $1) > 0 or strpos(lower(name), $1) > 0 or strpos(lower(organisation), $1) > 0";
  const needle = search.trim().toLowerCase();
  const rows = await query<Person>(
    `select id, name, email, organisation, role, plan, "createdAt" as created_at from users where ${where}
     order by "createdAt" desc, id limit ${STAFF_PAGE_SIZE} offset $2`,
    [needle, offset(page)],
  );
  const [{ total }] = await query<{ total: number }>(`select count(*)::int as total from users where ${where}`, [needle]);
  return { rows, total };
}

export async function changeRole(actorId: string, userId: string, role: Role): Promise<void> {
  // Admins cannot change their own role, so there is always one left.
  if (actorId === userId) return;
  await transaction(async (q) => {
    // Read again inside the transaction, in case this admin has just lost the role.
    const [actor] = await q<{ role: Role }>("select role from users where id = $1 for share", [actorId]);
    const [before] = await q<{ role: Role }>("select role from users where id = $1 for update", [userId]);
    if (actor?.role !== "admin" || !before || before.role === role) return;
    await q("update users set role = $2 where id = $1", [userId, role]);
    await q("insert into staff_log (actor_id, action, target, details) values ($1, 'role_changed', $2, $3)", [actorId, userId, JSON.stringify({ before: before.role, after: role })]);
  });
}

export interface LogEntry {
  id: string;
  actor: string | null;
  action: string;
  target: string;
  person: string | null;
  details: Record<string, unknown>;
  created_at: Date;
}

export async function listLog(page: number): Promise<{ rows: LogEntry[]; total: number }> {
  const rows = await query<LogEntry>(
    `select l.id, a.email as actor, l.action, l.target, t.email as person, l.details, l.created_at
     from staff_log l
     left join users a on a.id = l.actor_id
     left join users t on l.action = 'role_changed' and t.id = l.target
     order by l.id desc limit ${STAFF_PAGE_SIZE} offset $1`,
    [offset(page)],
  );
  const [{ total }] = await query<{ total: number }>("select count(*)::int as total from staff_log");
  return { rows, total };
}
