import type { UseLimit } from "@/lib/use-limits";

/** Tells a company, before it uses the tool, that the license or the data limit commercial use. */
export function UseLimitNote({ limit }: { limit?: UseLimit | null }) {
  if (!limit) return null;
  if (limit.unverified) return <p role="note" className="m-0 text-sm text-or">{limit.text}</p>;
  return (
    <div role="note" className="bg-ors text-or rounded-2xl p-5 flex flex-col gap-1 text-sm">
      <span className="font-semibold text-base">{limit.title}</span>
      <span>{limit.text}</span>
      {limit.source && (
        <a className="underline font-medium self-start" href={limit.source.url} target="_blank" rel="noopener noreferrer">
          {limit.source.label}
        </a>
      )}
    </div>
  );
}
