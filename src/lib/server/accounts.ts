import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ACCOUNTS_ENABLED } from "../auth-config";
import { getAuth } from "./auth";

export type Role = "user" | "moderator" | "admin";
export type Plan = "free" | "pro";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  organisation: string;
  role: Role;
  plan: Plan;
  welcomed: boolean;
}

export const isStaff = (u: Pick<CurrentUser, "role">) => u.role !== "user";

/** The signed-in person, or null. Read once per request, from the database, so a role change applies at once. */
export const getUser = cache(async (): Promise<CurrentUser | null> => {
  if (!ACCOUNTS_ENABLED) return null;
  const h = await headers();
  // Most visitors have no session: no need to ask the database.
  if (!h.get("cookie")?.includes("better-auth.session_token")) return null;
  const session = await getAuth().api.getSession({ headers: h });
  if (!session) return null;
  const u = session.user;
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    organisation: u.organisation ?? "",
    role: u.role as Role,
    plan: u.plan as Plan,
    welcomed: !!u.welcomed,
  };
});

export const signInUrl = (next: string) => `/sign-in?next=${encodeURIComponent(next)}`;

/** For pages: sends visitors to the sign-in page, then back here. */
export async function requireUser(next: string): Promise<CurrentUser> {
  return (await getUser()) ?? redirect(signInUrl(next));
}

/** For staff pages. Everybody else is sent to their workspace. */
export async function requireStaff(next: string, adminOnly = false): Promise<CurrentUser> {
  const user = await requireUser(next);
  if (user.role === "admin" || (!adminOnly && isStaff(user))) return user;
  redirect("/workspace");
}
