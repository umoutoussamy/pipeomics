import { ACCOUNTS_ENABLED } from "@/lib/auth-config";

/** Not a Link: 45,000 pages carry it, and it should not be prefetched. */
export function ReportLink({ id }: { id: string }) {
  if (!ACCOUNTS_ENABLED) return null;
  return (
    <a className="link text-sm px-1" rel="nofollow" href={`/report?tool=${encodeURIComponent(id)}`}>
      Report a problem on this page
    </a>
  );
}
