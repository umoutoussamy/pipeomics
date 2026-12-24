import { useId, type ReactNode } from "react";
import { PIPELINE_READY } from "@/lib/data/pipeline-ready";
import { testDate } from "@/lib/format-date";
import type { MissingField } from "@/lib/full-catalog";
import { PopoverLink } from "./PopoverLink";

const base = "inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md whitespace-nowrap";

/**
 * A badge that opens a short explanation. It uses the browser's own popover, so it opens without any script.
 * Never put it inside a link: in a clickable card, use the "card-link" class on the title instead.
 */
function BadgeButton({ color, label, title, children }: { color: string; label: ReactNode; title: string; children: ReactNode }) {
  const id = useId();
  return (
    <span className="relative z-10 inline-flex">
      <button type="button" popoverTarget={id} className={`${base} ${color} badge-button cursor-pointer hover:opacity-85`}>
        {label}
      </button>
      <span id={id} popover="auto" role="dialog" aria-label={title} className="badge-popover">
        <span className="flex flex-col gap-2">
          <span className="font-semibold">{title}</span>
          {children}
        </span>
      </span>
    </span>
  );
}

export function CompleteBadge() {
  return (
    <BadgeButton
      color="bg-acs text-ac"
      title="What does Complete mean?"
      label={
        <>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M2 6.5l2.6 2.6L10 3.4" />
          </svg>
          Complete
        </>
      }
    >
      <span>The page documents the install, the license, the input and output formats, and a published article.</span>
      <span className="text-mu">It says nothing about whether we ran the tool: that is what Pipeline-ready means.</span>
      <PopoverLink className="link" href="/how-we-test#complete">The two badges compared</PopoverLink>
    </BadgeButton>
  );
}

/** With an id, the explanation gives the test of that tool. */
export function ReadyBadge({ id }: { id?: string }) {
  const test = id ? PIPELINE_READY[id] : undefined;
  return (
    <BadgeButton color="bg-ac text-sf" title="What does Pipeline-ready mean?" label="Pipeline-ready">
      <span>We installed this tool, ran it with the command our builder writes, and checked what came out on test data.</span>
      <span className="text-mu">It does not promise a perfect result on your own data.</span>
      {test && (
        <span>
          Tested: version {test.version}, {testDate(test.testedOn)}. <PopoverLink className="link" href={`/tools/${id}#test`}>See the test</PopoverLink>
        </span>
      )}
      <PopoverLink className="link" href="/how-we-test">How we test tools</PopoverLink>
    </BadgeButton>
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
