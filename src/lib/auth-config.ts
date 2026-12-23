import "server-only";

/**
 * Accounts are on once the database, the secret and at least one way to sign in are configured
 * (see .env.example). Until then the site works as before: the builder is open and pipelines are
 * saved in the browser. The values are read when the site is built, so redeploy after a change.
 */
export type SignInMethod = "google" | "email";

export const SIGN_IN_METHODS: SignInMethod[] = [
  ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? (["google"] as const) : []),
  ...(process.env.SMTP_URL && process.env.EMAIL_FROM ? (["email"] as const) : []),
];

export const ACCOUNTS_ENABLED = !!process.env.DATABASE_URL && !!process.env.BETTER_AUTH_SECRET && SIGN_IN_METHODS.length > 0;
