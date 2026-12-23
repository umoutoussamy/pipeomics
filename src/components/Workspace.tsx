"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { deleteSaved, loadSaved, type SavedPipeline } from "@/lib/storage";
import { analyse } from "@/lib/pipeline";
import { StepTrail } from "./converter";
import { Arrow, FormatChip } from "./ui";

let cache: { raw: string | null; list: SavedPipeline[] } = { raw: null, list: [] };
const listeners = new Set<() => void>();

function read(): SavedPipeline[] {
  const raw = localStorage.getItem("po-pipelines");
  if (raw !== cache.raw) cache = { raw, list: loadSaved() };
  return cache.list;
}
const EMPTY: SavedPipeline[] = [];

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

export function Workspace() {
  const list = useSyncExternalStore(subscribe, read, () => EMPTY);

  if (list.length === 0) {
    return (
      <div className="bg-sf border border-bd rounded-2xl p-8 text-center flex flex-col items-center gap-3">
        <p className="m-0 text-mu">No saved pipeline yet.</p>
        <div className="flex gap-3 flex-wrap justify-center">
          <Link href="/builder" className="inline-flex items-center min-h-11 px-4 rounded-xl bg-ac text-sf font-semibold">
            Open the builder
          </Link>
          <Link href="/pipelines" className="inline-flex items-center min-h-11 px-4 rounded-xl border border-bd font-medium">
            Start from a template
          </Link>
        </div>
      </div>
    );
  }

  return (
    <ul className="list-none m-0 p-0 grid gap-3">
      {list.map((p) => {
        const a = analyse(p.pipeline);
        return (
          <li key={p.id} className="bg-sf border border-bd rounded-2xl p-5 flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display text-lg font-semibold flex-1">{p.name}</span>
              <span className="text-xs text-mu">Saved {new Date(p.savedAt).toLocaleString()}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <FormatChip id={p.pipeline.input} link={false} />
              <Arrow />
              <StepTrail steps={p.pipeline.steps} />
              <Arrow />
              {a.results.map((f) => (
                <FormatChip key={f} id={f} on link={false} />
              ))}
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <Link href={`/builder?saved=${p.id}`} className="inline-flex items-center min-h-10 px-3.5 rounded-xl bg-ac text-sf font-semibold text-sm">
                Open
              </Link>
              <button
                type="button"
                onClick={() => {
                  deleteSaved(p.id);
                  listeners.forEach((l) => l());
                }}
                className="min-h-10 px-3.5 rounded-xl border border-bd text-sm cursor-pointer hover:bg-rds hover:text-rd"
              >
                Delete
              </button>
              {!a.ready && <span className="text-xs text-rd">Has incompatible links</span>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
