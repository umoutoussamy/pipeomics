import { getTool } from "./catalog";
import { comparesSamples, isReportOnly, stepOutput, stepsBefore, type Branch, type Join, type Line, type Pipeline, type Step } from "./pipeline";
import type { ListKind, Setting } from "./types";

/**
 * Branches that each give a list of genes or of proteins can be joined again, to see what the methods agree on.
 * Branches that each sort the contigs of a metagenome into genomes can be merged, to keep the best version of each genome.
 */

/** What a gene needs to be kept: to be found by all the methods, by at least two, or by at least one. */
export const JOIN_RULES = ["all", "two", "one"] as const;
export type JoinRule = (typeof JOIN_RULES)[number];

/** What the user reads for a kind of list, what the join is called, and what it writes: first the table that the next step reads. */
export const JOINS: Record<ListKind, { name: string; noun: string; outputs: string[] }> = {
  genes: { name: "Compare the lists", noun: "genes", outputs: ["tsv", "pdf"] },
  proteins: { name: "Compare the lists", noun: "proteins", outputs: ["tsv", "pdf"] },
  bins: { name: "Merge the genomes", noun: "genomes", outputs: ["tsv"] },
};

const KINDS = Object.keys(JOINS) as ListKind[];

export const JOIN_LIMIT: Setting = {
  id: "maxP",
  kind: "number",
  label: "Largest adjusted p-value",
  help: "A method finds a gene or a protein when its adjusted p-value is below this limit. A step after this one also has a limit of its own.",
  min: 0.000001,
  max: 0.5,
  decimals: true,
  default: "0.05",
};

/** The last test of a branch that wrote a list, whatever follows it (a volcano plot reads the list, but writes a figure). */
export function listStep(p: Pipeline, branch: Branch): { step: Step; kind: ListKind; method: string } | null {
  for (const step of branch.steps.toReversed()) {
    const tool = step.kind === "tool" ? getTool(step.toolId) : undefined;
    if (!tool?.lists || stepOutput(step) !== "tsv") continue;
    // Before the samples come together, there would be one list per sample.
    const together = !comparesSamples(p) || [...stepsBefore(p, step), step].some((s) => s.kind === "tool" && getTool(s.toolId)?.comparesSamples);
    // Bins can only be merged when they were made from the same contigs: those that wait at the split.
    const same = tool.lists !== "bins" || branch.steps.slice(0, branch.steps.indexOf(step)).every(isReportOnly);
    return together && same ? { step, kind: tool.lists, method: tool.name } : null;
  }
  return null;
}

/** The branches of a line that can be compared, all with the same kind of list. Empty when there are fewer than two. */
export function joinable(p: Pipeline, line: Line): { kind: ListKind; branches: string[] } {
  const lists = (line.branches ?? []).flatMap((b) => {
    const list = listStep(p, b);
    return list ? [{ uid: b.uid, kind: list.kind }] : [];
  });
  const of = (kind: ListKind) => ({ kind, branches: lists.filter((l) => l.kind === kind).map((l) => l.uid) });
  const best = KINDS.map(of).reduce((a, b) => (b.branches.length > a.branches.length ? b : a));
  return best.branches.length > 1 ? best : { ...best, branches: [] };
}

/** The joined branches, in the order of the pipeline. A tool used in two of them is told apart by the letter of its branch. */
export function joinedLists(p: Pipeline, line: Line, labels: string[]): { kind: ListKind; lists: { step: Step; label: string; method: string }[] } {
  const { kind, branches } = joinable(p, line);
  const found = (line.branches ?? []).flatMap((b, i) => {
    const list = line.join?.from.includes(b.uid) && branches.includes(b.uid) ? listStep(p, b) : null;
    return list ? [{ ...list, label: labels[i] }] : [];
  });
  const twice = (method: string) => found.filter((l) => l.method === method).length > 1;
  return { kind, lists: found.map(({ step, label, method }) => ({ step, label, method: twice(method) ? `${label} ${method}` : method })) };
}

/** Why the branches cannot be compared any more, or null when they can. */
export function joinProblem(p: Pipeline, line: Line): string | null {
  const join = line.join;
  if (!join) return null;
  const able = joinable(p, line).branches;
  if (join.from.filter((uid) => able.includes(uid)).length < 2) return "Choose at least two branches that give the same kind of result: a list of genes, a list of proteins, or genomes rebuilt from the same contigs.";
  if (join.from.some((uid) => !able.includes(uid))) return "One of the joined branches no longer gives a result to join. Leave it out, or add its tool again.";
  return null;
}

/** With two branches, "at least two" is the same as "all". */
export function ruleOf(join: Pick<Join, "keep" | "from">): JoinRule {
  return join.keep === "two" && join.from.length <= 2 ? "all" : join.keep;
}
