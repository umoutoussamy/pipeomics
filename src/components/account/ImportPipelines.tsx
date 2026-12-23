"use client";

import { useState, useTransition } from "react";
import { refreshAction, savePipelineAction } from "@/lib/actions";
import { forgetBrowserPipeline, useBrowserPipelines } from "@/lib/use-browser-pipelines";
import { PipelineSummary } from "./MyPipelines";

/** Offers to move the pipelines saved in this browser into the account. Shows nothing when there are none. */
export function ImportPipelines() {
  const list = useBrowserPipelines();
  const [skipped, setSkipped] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, start] = useTransition();
  if (list.length === 0) return null;
  const chosen = list.filter((p) => !skipped.includes(p.id));

  function add() {
    setError(null);
    start(async () => {
      try {
        for (const p of chosen) {
          const result = await savePipelineAction(null, p.name, p.pipeline);
          if ("error" in result) {
            setError(`“${p.name}” could not be added. It is still in this browser.`);
            break;
          }
          // Only once the account has it.
          forgetBrowserPipeline(p.id);
        }
        await refreshAction();
      } catch {
        setError("The server did not answer. What was not added is still in this browser.");
      }
    });
  }

  return (
    <section aria-labelledby="import" className="border border-ac rounded-2xl bg-sf p-5 flex flex-col gap-3">
      <h2 id="import" className="font-display text-xl font-semibold m-0">Bring your saved pipelines</h2>
      <p className="m-0 text-mu">
        We found {list.length} {list.length === 1 ? "pipeline" : "pipelines"} saved in this browser. Add {list.length === 1 ? "it" : "them"} to your account to open{" "}
        {list.length === 1 ? "it" : "them"} anywhere.
      </p>
      {list.map((p) => (
        <label key={p.id} className="flex items-start gap-3 border-t border-bd pt-3 cursor-pointer">
          <input
            type="checkbox"
            checked={!skipped.includes(p.id)}
            onChange={(e) => setSkipped((s) => (e.target.checked ? s.filter((id) => id !== p.id) : [...s, p.id]))}
            className="w-5 h-5 mt-0.5 accent-ac"
          />
          <span className="flex flex-col gap-1.5 min-w-0">
            <span className="font-medium break-words">{p.name}</span>
            <PipelineSummary pipeline={p.pipeline} />
          </span>
        </label>
      ))}
      {error && <p role="alert" className="m-0 text-sm text-rd">{error}</p>}
      <button type="button" disabled={busy || chosen.length === 0} onClick={add} className="self-start min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold cursor-pointer disabled:opacity-50">
        {busy ? "Adding…" : `Add ${chosen.length} to my account`}
      </button>
    </section>
  );
}
