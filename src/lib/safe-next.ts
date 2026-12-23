/** Page to open after signing in. Anything that is not a page of this site falls back to the workspace. */
export function safeNext(value: string | string[] | undefined | null, fallback = "/workspace"): string {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;
  try {
    const url = new URL(value, "http://site.invalid");
    if (url.host !== "site.invalid" || url.pathname.startsWith("//")) return fallback;
    return url.pathname + url.search;
  } catch {
    return fallback;
  }
}
