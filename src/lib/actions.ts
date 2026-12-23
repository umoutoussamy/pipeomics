"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { refresh, updateTag } from "next/cache";
import { parseCorrection, type CorrectionErrors } from "./corrections";
import { parsePipeline } from "./pipeline";
import { getUser, requireStaff, requireUser, type Role } from "./server/accounts";
import { correctionTag, editableTool, writeCorrection } from "./server/corrections";
import { query } from "./server/db";
import { removePipeline, writePipeline } from "./server/pipelines";
import { changeReport, changeRole, createReport, REPORT_KINDS, type ReportKind, type ReportStatus } from "./server/staff";
import { safeNext } from "./safe-next";

const text = (form: FormData, name: string, max: number) => String(form.get(name) ?? "").trim().slice(0, max);

// Pipelines ---------------------------------------------------------------------------------------

export type SaveResult = { id: string } | { error: "signed-out" | "full" | "invalid" };

export async function savePipelineAction(id: string | null, name: string, pipeline: unknown): Promise<SaveResult> {
  const user = await getUser();
  if (!user) return { error: "signed-out" };
  const clean = parsePipeline(pipeline);
  if (!clean || typeof name !== "string") return { error: "invalid" };
  const saved = await writePipeline(user.id, typeof id === "string" ? id : null, name.trim().slice(0, 200) || "Untitled pipeline", clean);
  return saved ? { id: saved } : { error: "full" };
}

export async function deletePipelineAction(id: string): Promise<void> {
  const user = await requireUser("/workspace");
  await removePipeline(user.id, String(id));
}

/** Shows the list again after the browser changed it. */
export async function refreshAction(): Promise<void> {
  refresh();
}

// Account -----------------------------------------------------------------------------------------

export async function saveProfileAction(_: unknown, form: FormData): Promise<{ saved: boolean }> {
  const user = await requireUser("/account");
  await query('update users set name = $2, organisation = $3, "updatedAt" = now() where id = $1', [user.id, text(form, "name", 100), text(form, "organisation", 200)]);
  refresh();
  return { saved: true };
}

export async function finishWelcomeAction(form: FormData): Promise<void> {
  const user = await requireUser("/welcome");
  await query('update users set name = $2, welcomed = true, "updatedAt" = now() where id = $1', [user.id, text(form, "name", 100)]);
  // The header shows the name.
  refresh();
  redirect(safeNext(text(form, "next", 2000)));
}

export async function deleteAccountAction(): Promise<void> {
  const user = await requireUser("/account");
  // The only admin must not disappear by mistake. Their role has to be removed first.
  if (user.role === "admin") return;
  await query("delete from users where id = $1", [user.id]);
  const jar = await cookies();
  for (const c of jar.getAll()) if (c.name.includes("better-auth.")) jar.delete({ name: c.name, path: "/", secure: c.name.startsWith("__Secure-") });
  redirect("/?account=deleted");
}

// Reports -----------------------------------------------------------------------------------------

export async function reportAction(_: unknown, form: FormData): Promise<{ sent?: boolean; error?: string }> {
  const toolId = text(form, "tool", 300);
  const user = await requireUser(`/report?tool=${encodeURIComponent(toolId)}`);
  const kind = text(form, "kind", 20);
  const message = text(form, "message", 2000);
  if (!Object.hasOwn(REPORT_KINDS, kind) || !editableTool(toolId)) return { error: "This report is not valid. Reload the page and try again." };
  if (!message) return { error: "Tell us what should change." };
  if (!(await createReport(user.id, toolId, kind as ReportKind, message))) return { error: "You have sent many reports today. Thank you! Please come back tomorrow." };
  return { sent: true };
}

// Staff -------------------------------------------------------------------------------------------

export async function changeReportAction(form: FormData): Promise<void> {
  const user = await requireStaff("/staff");
  const id = text(form, "id", 20);
  const status = text(form, "status", 20);
  if (/^\d{1,18}$/.test(id) && ["open", "resolved", "dismissed"].includes(status)) await changeReport(user.id, id, status as ReportStatus);
  refresh();
}

export async function correctToolAction(_: unknown, form: FormData): Promise<{ saved?: boolean; errors?: CorrectionErrors }> {
  const user = await requireStaff("/staff");
  const toolId = text(form, "tool", 300);
  const tool = editableTool(toolId);
  if (!tool) return {};
  const { fields, errors } = parseCorrection((f) => String(form.get(f) ?? ""), tool.original, tool.allowed);
  if (Object.keys(errors).length) return { errors };
  await writeCorrection(user.id, toolId, fields);
  updateTag(correctionTag(toolId.slice(0, 200)));
  return { saved: true };
}

export async function changeRoleAction(form: FormData): Promise<void> {
  const user = await requireStaff("/staff/people", true);
  const role = text(form, "role", 20);
  if (["user", "moderator", "admin"].includes(role)) await changeRole(user.id, text(form, "id", 100), role as Role);
  refresh();
}
