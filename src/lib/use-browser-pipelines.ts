"use client";

import { useSyncExternalStore } from "react";
import { deleteSaved, loadSaved, type SavedPipeline } from "./storage";

let cache: { raw: string | null; list: SavedPipeline[] } = { raw: null, list: [] };
const listeners = new Set<() => void>();
const EMPTY: SavedPipeline[] = [];

function read(): SavedPipeline[] {
  const raw = localStorage.getItem("po-pipelines");
  if (raw !== cache.raw) cache = { raw, list: loadSaved() };
  return cache.list;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

/** Pipelines saved in this browser, without an account. */
export function useBrowserPipelines(): SavedPipeline[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function forgetBrowserPipeline(id: string) {
  deleteSaved(id);
  listeners.forEach((l) => l());
}
