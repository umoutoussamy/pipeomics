import { getTool } from "./catalog";
import { allLines, analyse, stepNumbers, templatePipeline } from "./pipeline";
import { lineId } from "./pipeline-edits";
import type { PipelineTemplate, Tool } from "./types";

/** The shared steps of a ready-made pipeline, or one of its branches. */
export interface TemplateRow {
  /** A, B, A1… Empty for the shared steps. */
  label: string;
  name: string;
  tools: Tool[];
  /** The number of its first step: a branch goes on from the shared steps. */
  firstStep: number;
  /** What this line gives. Empty when it goes on in branches. */
  outputs: string[];
}

/** The shared steps, then each branch followed by its own branches. */
export function templateRows(t: PipelineTemplate): TemplateRow[] {
  let n = 0;
  const pipeline = templatePipeline(t, () => `t${++n}`);
  const { lines, resultsByLine } = analyse(pipeline);
  const numbers = stepNumbers(pipeline);
  return allLines(pipeline).map((line) => {
    const id = lineId(line);
    const { label, name } = lines.get(id)!;
    const tools = line.steps.flatMap((s) => (s.kind === "tool" ? getTool(s.toolId) ?? [] : []));
    const result = resultsByLine.find((r) => (r.branch ?? "") === id && !r.onTheWay);
    const firstStep = parseInt(numbers.get(line.steps[0]?.uid) ?? "1", 10);
    return { label, name, tools, firstStep, outputs: result?.formats ?? [] };
  });
}

/** What each branch gives, or the main output of the last tool of a pipeline without branches. */
export function templateOutputs(t: PipelineTemplate): string[] {
  if (t.branches) return [...new Set(templateRows(t).flatMap((r) => r.outputs))];
  return [getTool(t.steps[t.steps.length - 1])?.outputs[0] ?? t.input];
}
