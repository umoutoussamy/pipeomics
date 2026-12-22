import type { Pipeline } from "./pipeline";

export interface SavedPipeline {
  id: string;
  name: string;
  savedAt: string;
  pipeline: Pipeline;
}

const KEY = "po-pipelines";

export function loadSaved(): SavedPipeline[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as SavedPipeline[]) : [];
  } catch {
    return [];
  }
}

export function savePipeline(entry: SavedPipeline): void {
  const list = loadSaved().filter((p) => p.id !== entry.id);
  list.unshift(entry);
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function deleteSaved(id: string): void {
  localStorage.setItem(KEY, JSON.stringify(loadSaved().filter((p) => p.id !== id)));
}
