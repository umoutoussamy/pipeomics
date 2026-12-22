import type { MissingField } from "@/lib/full-catalog";

const base = "inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md whitespace-nowrap";

export function CompleteBadge() {
  return (
    <span className={`${base} bg-acs text-ac`} title="Install, license, input and output formats, and a published article are all documented">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M2 6.5l2.6 2.6L10 3.4" />
      </svg>
      Complete
    </span>
  );
}

export function ReadyBadge() {
  return (
    <span className={`${base} bg-ac text-sf`} title="We ran this tool successfully in a pipeline">
      Pipeline-ready
    </span>
  );
}

export function WarningBadge() {
  return <span className={`${base} bg-rds text-rd`}>Reliability warning</span>;
}

export const MISSING_LABEL: Record<MissingField, string> = {
  install: "install package",
  license: "license",
  input: "input formats",
  output: "output formats",
  article: "article",
};
