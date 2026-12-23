import "server-only";
import { betterAuth } from "better-auth";
import { magicLink } from "better-auth/plugins";
import { SITE_URL } from "../site";
import { SIGN_IN_METHODS } from "../auth-config";
import { getPool } from "./db";
import { sendSignInLink } from "./email";

/** Previews have their own address; everywhere else it is the public URL of the site. */
const BASE_URL = process.env.VERCEL_ENV === "preview" && process.env.VERCEL_BRANCH_URL ? `https://${process.env.VERCEL_BRANCH_URL}` : SITE_URL;

const DAY = 60 * 60 * 24;

function create() {
  return betterAuth({
    appName: "PipeOmics",
    baseURL: BASE_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    database: getPool(),
    telemetry: { enabled: false },
    user: {
      modelName: "users",
      // `input: false`: nobody can set these through the sign-in API. See server/accounts.ts for the changes allowed.
      additionalFields: {
        organisation: { type: "string", required: false, defaultValue: "", input: false },
        role: { type: "string", required: false, defaultValue: "user", input: false },
        plan: { type: "string", required: false, defaultValue: "free", input: false },
        welcomed: { type: "boolean", required: false, defaultValue: false, input: false },
      },
    },
    session: {
      modelName: "sessions",
      // Pages read the session but cannot extend its cookie, so its length is fixed.
      expiresIn: 30 * DAY,
      disableSessionRefresh: true,
    },
    account: { modelName: "accounts", encryptOAuthTokens: true },
    verification: { modelName: "verifications", storeIdentifier: "hashed" },
    // Kept in the database, because each server instance has its own memory.
    rateLimit: { enabled: true, storage: "database", modelName: "rate_limits" },
    socialProviders: SIGN_IN_METHODS.includes("google")
      ? { google: { clientId: process.env.GOOGLE_CLIENT_ID!, clientSecret: process.env.GOOGLE_CLIENT_SECRET!, prompt: "select_account" as const } }
      : {},
    plugins: SIGN_IN_METHODS.includes("email")
      ? [
          magicLink({
            expiresIn: 60 * 60,
            storeToken: "hashed",
            sendMagicLink: async ({ email, token, url }) => {
              // The link opens a page with a button. Many university mail filters open links by
              // themselves, which would use up a link that signs in directly.
              const link = new URL("/auth/confirm", BASE_URL);
              link.searchParams.set("token", token);
              link.searchParams.set("next", new URL(url).searchParams.get("callbackURL") ?? "/workspace");
              await sendSignInLink(email, link.toString());
            },
          }),
        ]
      : [],
  });
}

let auth: ReturnType<typeof create> | undefined;
export function getAuth() {
  auth ??= create();
  return auth;
}
