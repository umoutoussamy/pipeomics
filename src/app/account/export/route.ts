import { getUser } from "@/lib/server/accounts";
import { query } from "@/lib/server/db";

/** Everything held about the signed-in person, as one file. Secrets such as session tokens are left out. */
export async function GET(): Promise<Response> {
  const user = await getUser();
  if (!user) return new Response("Sign in first.", { status: 401 });
  const [profile, signIns, sessions, pipelines, reports, staffActions] = await Promise.all([
    query('select id, name, email, image, organisation, role, plan, "createdAt" from users where id = $1', [user.id]),
    query('select "providerId" as provider, "accountId" as id, "createdAt" from accounts where "userId" = $1', [user.id]),
    query('select "createdAt", "expiresAt", "ipAddress", "userAgent" from sessions where "userId" = $1', [user.id]),
    query("select id, name, pipeline, created_at, updated_at from pipelines where user_id = $1", [user.id]),
    query("select tool_id, kind, message, status, created_at from reports where reporter_id = $1", [user.id]),
    query("select action, target, created_at from staff_log where actor_id = $1", [user.id]),
  ]);
  return new Response(JSON.stringify({ profile: profile[0], signIns, sessions, pipelines, reports, staffActions }, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": 'attachment; filename="pipeomics-my-data.json"',
      "Cache-Control": "private, no-store",
    },
  });
}
