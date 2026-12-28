import { allLines, MAX_BRANCHES, MAX_DEPTH, newUid, type Branch, type Line, type Pipeline, type Step } from "./pipeline";

/**
 * Changes to a pipeline. Each one returns a new pipeline.
 * A line is named by the uid of its branch, or by TRUNK for the steps that all the branches share.
 */
export const TRUNK = "";

export const lineId = (line: Line): string => ("uid" in line ? (line as Branch).uid : TRUNK);

export function findLine(p: Pipeline, id: string): Line | undefined {
  return allLines(p).find((l) => lineId(l) === id);
}

/** The lines that lead to this one, from the shared steps to the line itself. */
export function pathTo(from: Line, id: string): Line[] {
  if (lineId(from) === id) return [from];
  for (const b of from.branches ?? []) {
    const path = pathTo(b, id);
    if (path.length) return [from, ...path];
  }
  return [];
}

function editLine<T extends Line>(line: T, id: string, edit: (line: Line) => Line): T {
  if (lineId(line) === id) return { ...line, ...edit(line) };
  return line.branches ? { ...line, branches: line.branches.map((b) => editLine(b, id, edit)) } : line;
}

function editSteps<T extends Line>(line: T, edit: (steps: Step[]) => Step[]): T {
  return { ...line, steps: edit(line.steps), ...(line.branches && { branches: line.branches.map((b) => editSteps(b, edit)) }) };
}

export function insertSteps(p: Pipeline, id: string, index: number, steps: Step[]): Pipeline {
  return editLine(p, id, (l) => ({ ...l, steps: l.steps.toSpliced(index, 0, ...steps) }));
}

export function removeStep(p: Pipeline, uid: string): Pipeline {
  return editSteps(p, (steps) => steps.filter((s) => s.uid !== uid));
}

export function updateStep(p: Pipeline, uid: string, edit: (step: Extract<Step, { kind: "tool" }>) => Step): Pipeline {
  return editSteps(p, (steps) => steps.map((s) => (s.uid === uid && s.kind === "tool" ? edit(s) : s)));
}

/** Moves a step before the one at `index` of a line, which can be another branch. */
export function moveStep(p: Pipeline, uid: string, id: string, index: number): Pipeline {
  const from = allLines(p).find((l) => l.steps.some((s) => s.uid === uid));
  const step = from?.steps.find((s) => s.uid === uid);
  if (!from || !step) return p;
  const earlier = lineId(from) === id && from.steps.indexOf(step) < index;
  return insertSteps(removeStep(p, uid), id, earlier ? index - 1 : index, [step]);
}

/** How many times the line splits, one branch inside another. */
const levels = (line: Line): number => (line.branches ? 1 + Math.max(...line.branches.map(levels)) : 0);

/** The analysis can split at this position: before a step, or at the end of a line that has no branches yet. */
export function canSplit(p: Pipeline, line: Line, index: number): boolean {
  if (line.branches && index === line.steps.length) return false;
  const depth = pathTo(p, lineId(line)).length - 1;
  return depth + 1 + levels(line) <= MAX_DEPTH;
}

/** What follows the split becomes the first branch. The second one is empty. */
export function splitLine(p: Pipeline, id: string, index: number): { pipeline: Pipeline; added: string } {
  const rest: Branch = { uid: newUid(), steps: [] };
  const added: Branch = { uid: newUid(), steps: [] };
  const pipeline = editLine(p, id, (l) => ({
    steps: l.steps.slice(0, index),
    branches: [{ ...rest, steps: l.steps.slice(index), ...(l.branches && { branches: l.branches }) }, added],
  }));
  return { pipeline, added: findLine(pipeline, rest.uid)?.steps.length ? added.uid : rest.uid };
}

export const canAddBranch = (line: Line): boolean => (line.branches?.length ?? 0) < MAX_BRANCHES;

export function addBranch(p: Pipeline, id: string): { pipeline: Pipeline; added: string } {
  const branch: Branch = { uid: newUid(), steps: [] };
  return { pipeline: editLine(p, id, (l) => ({ ...l, branches: [...(l.branches ?? []), branch] })), added: branch.uid };
}

/** A branch left alone is no longer a branch: its steps follow the shared ones. */
export function removeBranch(p: Pipeline, uid: string): Pipeline {
  const parent = pathTo(p, uid).at(-2);
  if (!parent?.branches) return p;
  const left = parent.branches.filter((b) => b.uid !== uid);
  return editLine(p, lineId(parent), (l) =>
    left.length > 1 ? { ...l, branches: left } : { steps: [...l.steps, ...left[0].steps], branches: left[0].branches },
  );
}

export function renameBranch(p: Pipeline, uid: string, name: string): Pipeline {
  return editLine(p, uid, (l) => ({ ...l, name }) as Line);
}
