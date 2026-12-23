import { ACCOUNTS_ENABLED } from "@/lib/auth-config";
import { getAuth } from "@/lib/server/auth";

async function handler(request: Request): Promise<Response> {
  if (!ACCOUNTS_ENABLED) return new Response("Not found", { status: 404 });
  return getAuth().handler(request);
}

export { handler as GET, handler as POST };
