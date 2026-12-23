"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { deletePipelineAction, refreshAction, savePipelineAction } from "@/lib/actions";
import { analyse, stepName } from "@/lib/pipeline";
import type { SavedPipeline } from "@/lib/storage";
import { StepTrail } from "../converter";
import { Arrow, FormatChip } from "../ui";

const button = "inline-flex items-center min-h-10 px-3.5 rounded-xl border border-bd text-sm font-medium cursor-pointer hover:bg-sf2 disabled:opacity-50";

/** What a pipeline does: its input, its steps and its results. */
export function PipelineSummary({ pipeline }: Pick<SavedPipeline, "pipeline">) {
  return (
    <span className="flex flex-wrap items-center gap-2 text-sm">
      <FormatChip id={pipeline.input} link={false} />
      <Arrow />
      <StepTrail steps={pipeline.steps} />
      <Arrow />
      {analyse(pipeline).results.map((f) => (
        <FormatChip key={f} id={f} on link={false} />
      ))}
    </span>
  );
}

export function MyPipelines({ list }: { list: SavedPipeline[] }) {
  const [q, setQ] = useState("");
  const [deleted, setDeleted] = useState<SavedPipeline | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, start] = useTransition();
  const needle = q.trim().toLowerCase();
  const shown = list.filter((p) => `${p.name} ${p.pipeline.steps.map(stepName).join(" ")}`.toLowerCase().includes(needle));

  function run(work: () => Promise<void>) {
    setError(null);
    start(async () => {
      try {
        await work();
        await refreshAction();
      } catch {
        setError("That did not work. Check your connection and try again.");
      }
    });
  }

  function add(name: string, p: SavedPipeline) {
    run(async () => {
      const result = await savePipelineAction(null, name, p.pipeline);
      if ("error" in result) setError(result.error === "full" ? "Your account already holds 500 pipelines." : "The pipeline could not be saved. Reload the page and try again.");
      else setDeleted(null);
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-3">
        <Link href="/builder" className="inline-flex items-center min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold">
          New pipeline
        </Link>
        {list.length > 0 && (
          <input
            type="search"
            aria-label="Search my pipelines"
            placeholder="Search by name or tool"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="h-11 px-3 rounded-xl border border-bd bg-sf flex-1 min-w-52 max-w-sm"
          />
        )}
      </div>
      {deleted && (
        <p role="status" className="m-0 rounded-xl bg-sf2 p-3 text-sm">
          “{deleted.name}” was deleted.{" "}
          <button type="button" disabled={busy} onClick={() => add(deleted.name, deleted)} className="link text-ac underline cursor-pointer">
            Undo
          </button>
        </p>
      )}
      {error && <p role="alert" className="m-0 text-sm text-rd">{error}</p>}

      {list.length === 0 ? (
        <div className="bg-sf border border-bd rounded-2xl p-8 flex flex-col gap-2">
          <h2 className="font-display text-xl font-semibold m-0">No saved pipeline yet</h2>
          <p className="m-0 text-mu">
            Build one from scratch, or <Link className="link" href="/pipelines">start from a ready-made pipeline</Link> and change it.
          </p>
        </div>
      ) : shown.length === 0 ? (
        <p className="m-0 text-mu">No pipeline matches “{q}”.</p>
      ) : (
        <ul className="list-none m-0 p-0 grid gap-3">
          {shown.map((p) => (
            <li key={p.id} className="bg-sf border border-bd rounded-2xl p-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h2 className="font-display text-lg font-semibold m-0 flex-1 min-w-40 break-words">{p.name}</h2>
                <span className="text-xs text-mu" suppressHydrationWarning>
                  Edited {new Date(p.savedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                </span>
              </div>
              <PipelineSummary pipeline={p.pipeline} />
              <div className="flex flex-wrap gap-2 items-center">
                <Link href={`/builder?saved=${p.id}`} className="inline-flex items-center min-h-10 px-3.5 rounded-xl bg-ac text-sf font-semibold text-sm">
                  Open
                </Link>
                <button type="button" disabled={busy} onClick={() => add(`${p.name.slice(0, 190)} (copy)`, p)} aria-label={`Duplicate ${p.name}`} className={button}>
                  Duplicate
                </button>
                <button
                  type="button"
                  disabled={busy}
                  aria-label={`Delete ${p.name}`}
                  onClick={() =>
                    run(async () => {
                      await deletePipelineAction(p.id);
                      setDeleted(p);
                    })
                  }
                  className={`${button} hover:text-rd`}
                >
                  Delete
                </button>
                {!analyse(p.pipeline).ready && <span className="text-xs text-rd">Has incompatible links</span>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
