import { converters, getConverter, getFormat, getTool, impossibleReason, formatName } from "./catalog";
import { JOIN_SCRIPT } from "./data/join-script";
import { JOIN_LIMIT, JOIN_RULES, joinable, joinedLists, joinProblem, JOINS, ruleOf, type JoinRule } from "./joins";
import { LONG_READS } from "./data/settings";
import { settingLabel, settingProblem, settingText, type SettingValues } from "./settings";
import type { Converter, ListKind, PipelineTemplate, Setting, TemplateBranch, TemplateLine, Tool, ToolInput, ToolSetting } from "./types";

export type Step =
  | { uid: string; kind: "tool"; toolId: string; output: string; settings?: SettingValues }
  | { uid: string; kind: "converter"; converterId: string; acceptedLoss?: boolean };

/** Steps that follow each other. They may end in branches, which all start from the data of the last step. */
export interface Line {
  steps: Step[];
  /** Two or more, or absent. */
  branches?: Branch[];
  /** The branches come together again. */
  join?: Join;
}

/** Compares the lists of some of the branches. Its steps then read the list that comes out. */
export interface Join extends Line {
  uid: string;
  /** The uids of the branches compared, two or more. */
  from: string[];
  keep: JoinRule;
  /** A method finds a gene when its adjusted p-value is below this limit. */
  maxP: string;
}

export interface Branch extends Line {
  uid: string;
  /** Chosen by the user. Without it, the branch is named after its last tool. */
  name?: string;
}

/** The analysis can split, and each branch can split once more. */
export const MAX_DEPTH = 2;
export const MAX_BRANCHES = 6;

export interface Pipeline extends Line {
  input: string;
  /** The FASTQ input is paired-end reads, in two files. Single-cell reads always are. */
  paired?: boolean;
  /** Settings that describe the data, for all the steps that use them. */
  settings?: SettingValues;
}

export function isPaired(p: Pipeline): boolean {
  return p.input === "cell-reads" || (p.input === "fastq" && !!p.paired);
}

/** Every line of the pipeline: the shared steps, then each branch followed by its own branches, then what follows their join. */
export function allLines(line: Line): Line[] {
  return [line, ...(line.branches ?? []).flatMap(allLines), ...(line.join ? [line.join] : [])];
}

/** Every step, in the order in which the script runs them. */
export function allSteps(line: Line): Step[] {
  return allLines(line).flatMap((l) => l.steps);
}

/** The steps that the data goes through before it reaches a line. */
function stepsAbove(from: Line, line: Line): Step[] | null {
  if (from === line) return [];
  for (const b of from.branches ?? []) {
    const above = stepsAbove(b, line);
    if (above) return [...from.steps, ...above];
  }
  return null;
}

/** The steps that the data goes through before this one. After a join, those that follow it. */
export function stepsBefore(p: Pipeline, step: Step): Step[] {
  const line = allLines(p).find((l) => l.steps.includes(step));
  return line ? [...(stepsAbove(p, line) ?? []), ...line.steps.slice(0, line.steps.indexOf(step))] : [];
}

/** The letter of a branch, or its letter and number inside another branch: A, B, A1, A2. */
export function branchLabel(parent: string, index: number): string {
  return parent ? `${parent}${index + 1}` : "ABCDEFGHIJ"[index];
}

/** The pipeline compares samples: its input is a sample sheet, and the steps before the comparison run once per sample. */
export function comparesSamples(p: Pipeline): boolean {
  return allSteps(p).some(isComparison);
}

function isComparison(step: Step): boolean {
  return step.kind === "tool" && !!getTool(step.toolId)?.comparesSamples;
}

/** The step's command for paired-end reads, when it fits the data that arrives: two files, or one made from pairs. */
function pairedCommand(step: Step, twoFiles: boolean): string | undefined {
  const command = step.kind === "tool" ? getTool(step.toolId)?.pairedCommand : undefined;
  return command?.includes("{in1}") === twoFiles ? command : undefined;
}

const isJoin = (line: Line): line is Join => "from" in line;

function isAfterJoin(p: Pipeline, step: Step): boolean {
  return allLines(p).some((l) => isJoin(l) && l.steps.includes(step));
}

/** The format that a step receives: that of the last step that changed the data. */
function incomingFormat(p: Pipeline, step: Step): string {
  const before = stepsBefore(p, step).filter((s) => !isReportOnly(s));
  if (before.length) return stepOutput(before[before.length - 1]);
  return isAfterJoin(p, step) ? "tsv" : p.input;
}

/** The settings that matter for this step, in this pipeline. */
export function stepSettings(p: Pipeline, step: Step): ToolSetting[] {
  const tool = step.kind === "tool" ? getTool(step.toolId) : undefined;
  if (!tool?.settings) return [];
  const main = tool.commandFrom?.[incomingFormat(p, step)] || (isPaired(p) && tool.pairedCommand) || tool.command;
  const command = [main, tool.prepare].join(" ");
  return tool.settings.filter(
    (s) =>
      command.includes(`{set.${s.setting.id}}`) &&
      (!s.outputs || s.outputs.includes(stepOutput(step))) &&
      // A pipeline that compares samples runs once per sample: it has no place for a control.
      !(s.setting.kind === "control" && comparesSamples(p)),
  );
}

/** The settings of the whole pipeline: those that describe the data, once each. */
export function sharedSettings(p: Pipeline): Setting[] {
  const all = allSteps(p).flatMap((step) => stepSettings(p, step)).map((s) => s.setting);
  return all.filter((s, i) => s.shared && all.findIndex((o) => o.id === s.id) === i);
}

/** Where the value of a setting is kept: in the pipeline when it describes the data, otherwise in the step. */
export function settingValues(p: Pipeline, step: Step, setting: Setting): SettingValues | undefined {
  return setting.shared ? p.settings : step.kind === "tool" ? step.settings : undefined;
}

/** The settings that must be corrected before the pipeline can run. */
export function settingProblems(p: Pipeline): { step: string; label: string; problem: string }[] {
  const limits = allLines(p).flatMap((line) => {
    const problem = isJoin(line) && settingProblem(JOIN_LIMIT, line.maxP);
    return problem ? [{ step: JOINS.genes.name, label: JOIN_LIMIT.label, problem }] : [];
  });
  const settings = allSteps(p).flatMap((step) =>
    stepSettings(p, step).flatMap(({ setting }) => {
      const problem = settingProblem(setting, settingValues(p, step, setting)?.[setting.id]);
      return problem ? [{ step: stepName(step), label: setting.label, problem }] : [];
    }),
  );
  return [...settings, ...limits];
}

/** The step reads contigs that this pipeline made from reads: its script can align those reads to the contigs. */
function alignsReads(p: Pipeline, step: Step): boolean {
  const tool = step.kind === "tool" ? getTool(step.toolId) : undefined;
  return !!tool?.readsOnContigs && p.input === "fastq" && incomingFormat(p, step) === "fasta";
}

/** The files that the user gives to this step, besides the data. */
export function stepNeeds(p: Pipeline, step: Step): ToolInput[] {
  const needs = step.kind === "tool" ? getTool(step.toolId)?.extraInputs ?? [] : [];
  return alignsReads(p, step) ? needs.filter((x) => !x.formats.includes("bam")) : needs;
}

/** The step compares the sample with a control. */
function readsControl(p: Pipeline, step: Step): boolean {
  return stepSettings(p, step).some(({ setting }) => setting.kind === "control" && settingValues(p, step, setting)?.[setting.id] === "yes");
}

/** The script takes a control sample next to the sample. */
export function usesControl(p: Pipeline): boolean {
  return allSteps(p).some((step) => readsControl(p, step));
}

/** How the data coming out of the previous step reaches a given step. */
export type Link =
  | { status: "ok"; format: string }
  | { status: "convert"; format: string; path: Converter[]; lossy: boolean }
  | { status: "blocked"; format: string; reason: string };

let counter = 0;
export function newUid(): string {
  counter += 1;
  return `s${Date.now().toString(36)}${counter}`;
}

/** The outputs of a tool that can go on to the next step. Reports are left out, unless the tool writes nothing else. */
export function passableOutputs(tool: Tool): string[] {
  const data = tool.outputs.filter((o) => o !== "html" && o !== "qc-logs");
  return data.length ? data : tool.outputs;
}

export function stepOutput(step: Step): string {
  if (step.kind === "tool") {
    const tool = getTool(step.toolId);
    return !tool || passableOutputs(tool).includes(step.output) ? step.output : passableOutputs(tool)[0];
  }
  return getConverter(step.converterId)?.to ?? "";
}

function stepOutputs(step: Step): string[] {
  return step.kind === "tool" ? getTool(step.toolId)?.outputs ?? [] : [stepOutput(step)];
}

/** The step only writes reports: the data it reads continues unchanged. */
export function isReportOnly(step: Step): boolean {
  return step.kind === "tool" && !!getTool(step.toolId)?.reportOnly;
}

export function stepAccepts(step: Step): string[] {
  if (step.kind === "tool") return getTool(step.toolId)?.inputs ?? [];
  const c = getConverter(step.converterId);
  return c ? [c.from] : [];
}

export function stepName(step: Step): string {
  if (step.kind === "tool") return getTool(step.toolId)?.name ?? step.toolId;
  const c = getConverter(step.converterId);
  return c ? `${formatName(c.from)} → ${formatName(c.to)}` : step.converterId;
}

/**
 * Position of each step as the user counts them, by uid: tools are numbered 1, 2, 3…, and go on in each branch
 * with its label (4A, 5A, 4B). A join, by its uid, takes the number that follows its longest branch.
 * A converter has no number of its own. It carries the number of the tool before it.
 */
export function stepNumbers(p: Pipeline): Map<string, string> {
  const numbers = new Map<string, string>();
  const go = (line: Line, label: string, from: number): number => {
    let n = from;
    for (const s of line.steps) numbers.set(s.uid, `${s.kind === "tool" ? ++n : n}${label}`);
    const last = Math.max(n, ...(line.branches ?? []).map((b, i) => go(b, branchLabel(label, i), n)));
    if (!line.join) return last;
    numbers.set(line.join.uid, `${last + 1}${label}`);
    return go(line.join, label, last + 1);
  };
  go(p, "", 0);
  return numbers;
}

/**
 * The names of the branches of a line: the user's, or what the last tool that changes the data is for.
 * Branches of the same kind take the name of that tool instead, so that they can be told apart.
 */
export function branchNames(line: Line): string[] {
  const own = (line.branches ?? []).map((b) => {
    const tools = b.steps.flatMap((s) => (s.kind === "tool" ? getTool(s.toolId) ?? [] : []));
    return tools.filter((t) => !t.reportOnly).at(-1) ?? tools.at(-1);
  });
  return (line.branches ?? []).map((b, i) => {
    const tool = own[i];
    if (b.name?.trim()) return b.name.trim();
    if (!tool) return "New branch";
    return own.filter((t) => t?.category === tool.category).length > 1 ? tool.name : tool.category;
  });
}

export function isLossy(step: Step): boolean {
  return step.kind === "converter" && !!getConverter(step.converterId)?.loss;
}

/**
 * Cheapest chain of converters from one format to any of the targets.
 * A lossless conversion costs 1, a lossy one 10, so lossless routes win.
 */
export function findConversion(from: string, targets: string[]): Converter[] | null {
  if (targets.includes(from)) return [];
  const dist = new Map<string, number>([[from, 0]]);
  const prev = new Map<string, Converter>();
  const queue = new Set<string>([from]);
  while (queue.size) {
    let cur = "";
    let best = Infinity;
    for (const f of queue) {
      const d = dist.get(f)!;
      if (d < best) {
        best = d;
        cur = f;
      }
    }
    queue.delete(cur);
    if (targets.includes(cur)) {
      const path: Converter[] = [];
      let f = cur;
      while (f !== from) {
        const c = prev.get(f)!;
        path.unshift(c);
        f = c.from;
      }
      return path;
    }
    for (const c of converters) {
      if (c.from !== cur) continue;
      const nd = best + (c.loss ? 10 : 1);
      if (nd < (dist.get(c.to) ?? Infinity)) {
        dist.set(c.to, nd);
        prev.set(c.to, c);
        queue.add(c.to);
      }
    }
  }
  return null;
}

export function analyseLink(format: string, step: Step): Link {
  const accepts = stepAccepts(step);
  // A tool that reads and writes the same formats (SeqKit) cannot add what the data lacks either.
  const missing = step.kind === "tool" && accepts.includes(format) && accepts.includes(stepOutput(step)) && impossibleReason(format, stepOutput(step));
  if (missing) return { status: "blocked", format, reason: `${missing} Choose ${formatName(format)} as the format that ${stepName(step)} passes on.` };
  if (accepts.includes(format)) return { status: "ok", format };
  const path = findConversion(format, accepts);
  if (path && path.length) return { status: "convert", format, path, lossy: path.some((c) => !!c.loss) };
  const target = accepts[0];
  const reason =
    accepts.map((a) => impossibleReason(format, a)).find(Boolean) ??
    `${stepName(step)} reads ${accepts.map(formatName).join(", ")}, and there is no known way to turn ${formatName(format)} into ${
      accepts.length > 1 ? "any of them" : formatName(target)
    }.`;
  return { status: "blocked", format, reason };
}

/** What comes out at the end of a line. */
export interface Result {
  /** The uid of the branch, or of the join. Null for the steps that all the branches share. */
  branch: string | null;
  /** A, B, A1… Empty for the shared steps. */
  label: string;
  name: string;
  formats: string[];
  /** The line goes on in branches: these are the reports it wrote on the way. */
  onTheWay: boolean;
}

export interface Analysis {
  /** How the data reaches each step, by its uid. */
  links: Map<string, Link>;
  /** Format of the data that continues after each step, by its uid. */
  passedOn: Map<string, string>;
  /** Format of the data at the start and at the end of each line, by the uid of the branch ("" for the shared steps). */
  lines: Map<string, { label: string; name: string; start: string; end: string; ready: boolean }>;
  /** What the pipeline produces: its data, and the reports written along the way. */
  results: string[];
  resultsByLine: Result[];
  /** Why some branches cannot be compared, by the uid of their join. */
  joinProblems: Map<string, string>;
  /** Branches without any step. */
  emptyBranches: number;
  /** Every link is compatible, no branch is empty and no setting needs a correction. */
  ready: boolean;
  lossySteps: Step[];
}

/** What travels along the pipeline, from one step to the next. */
export interface Flow {
  format: string;
  /** An earlier tool wrote logs that MultiQC can collect. */
  logs: boolean;
  /** The reads travel as two files. */
  twoFiles: boolean;
  /** What the join put together. The samples were compared before it. */
  joined?: ListKind;
}

/** How this data can reach a step, whether the step is already in the pipeline or not. */
export function linkTo(p: Pipeline, step: Step, flow: Flow): Link {
  const { format } = flow;
  const readsLogs = flow.logs && stepAccepts(step).includes("qc-logs");
  const oneFileOnly = flow.twoFiles && !readsLogs && !pairedCommand(step, true);
  const pairMissing = !flow.twoFiles && step.kind === "tool" && !!getTool(step.toolId)?.pairsOnly;
  const direct: Link = flow.joined && isComparison(step)
    ? { status: "blocked", format, reason: `${stepName(step)} compares samples, and the samples have already been compared in the branches.` }
    : pairMissing
    ? { status: "blocked", format, reason: `${stepName(step)} joins the two reads of a pair, so it needs two files. ${p.input === "fastq" ? "Set the input to paired reads, and put this step before the reads become one file." : "Start the pipeline from paired reads."}` }
    : oneFileOnly
      ? { status: "blocked", format, reason: `${stepName(step)} cannot take paired reads (two files) in the builder yet. Remove this step, or set the input to one file.` }
      : analyseLink(format, step);
  // MultiQC collects the logs of all earlier tools, whatever data is being passed on.
  return direct.status !== "ok" && readsLogs ? { status: "ok", format: "qc-logs" } : direct;
}

function flowAfter(step: Step, flow: Flow): Flow {
  const logs = flow.logs || stepOutputs(step).includes("qc-logs");
  if (isReportOnly(step)) return { ...flow, logs };
  return { ...flow, format: stepOutput(step), logs, twoFiles: flow.twoFiles && !!pairedCommand(step, true)?.includes("{out1}") };
}

const startFlow = (p: Pipeline): Flow => ({ format: p.input, logs: false, twoFiles: isPaired(p) });

const joinedFlow = (joined: ListKind): Flow => ({ format: JOINS[joined].outputs[0], logs: false, twoFiles: false, joined });

/** The data that waits at a position of a line. */
export function flowAt(p: Pipeline, line: Line, index: number): Flow {
  const split = allLines(p).find((l) => l.join && l.join === line);
  return [...(stepsAbove(p, line) ?? []), ...line.steps.slice(0, index)].reduce((flow, step) => flowAfter(step, flow), split ? joinedFlow(joinable(p, split).kind) : startFlow(p));
}

export function analyse(p: Pipeline): Analysis {
  const links: Analysis["links"] = new Map();
  const passedOn: Analysis["passedOn"] = new Map();
  const lines: Analysis["lines"] = new Map();
  const resultsByLine: Result[] = [];
  const joinProblems: Analysis["joinProblems"] = new Map();
  let emptyBranches = 0;

  /** Follows one line, then its branches. Tells whether all of them are ready. */
  const follow = (line: Line, branch: Branch | Join | null, label: string, name: string, start: Flow): boolean => {
    let flow = start;
    let produced = false; // this line made new data
    let ready = true;
    const reports: string[] = start.joined && line.steps.length ? [...JOINS[start.joined].outputs] : [];
    const place = { label, name, start: start.format, end: "", ready: true };
    lines.set(branch?.uid ?? "", place);
    for (const step of line.steps) {
      const link = linkTo(p, step, flow);
      links.set(step.uid, link);
      ready &&= link.status === "ok";
      if (isReportOnly(step)) reports.push(stepOutputs(step)[0]);
      else produced = true;
      flow = flowAfter(step, flow);
      passedOn.set(step.uid, flow.format);
    }
    place.end = flow.format;
    const onTheWay = !!line.branches;
    const formats = start.joined && !line.steps.length ? JOINS[start.joined].outputs : [...new Set(produced && !onTheWay ? [flow.format, ...reports] : reports)];
    if (formats.length) resultsByLine.push({ branch: branch?.uid ?? null, label, name, formats, onTheWay });
    if (branch && !isJoin(branch) && line.steps.length === 0 && !line.branches) {
      emptyBranches++;
      ready = false;
    }
    const names = branchNames(line);
    line.branches?.forEach((b, i) => {
      if (!follow(b, b, branchLabel(label, i), names[i], flow)) ready = false;
    });
    if (line.join) {
      const problem = joinProblem(p, line);
      if (problem) joinProblems.set(line.join.uid, problem);
      const { kind } = joinable(p, line);
      if (!follow(line.join, line.join, label, JOINS[kind].name, joinedFlow(kind)) || problem) ready = false;
    }
    place.ready = ready;
    return ready;
  };

  const compatible = follow(p, null, "", "Shared steps", startFlow(p));
  const steps = allSteps(p);
  return {
    links,
    passedOn,
    lines,
    results: [...new Set(resultsByLine.flatMap((r) => r.formats))],
    resultsByLine,
    joinProblems,
    emptyBranches,
    ready: steps.length > 0 && compatible && settingProblems(p).length === 0,
    lossySteps: steps.filter(isLossy),
  };
}

/** A tool step, using the tool's main (first) output by default. */
export function toolStep(toolId: string, output = getTool(toolId)?.outputs[0] ?? "", settings?: SettingValues, uid = newUid()): Step {
  return { uid, kind: "tool", toolId, output, ...(settings && { settings }) };
}

/** The pipeline of a ready-made one, with new steps. A page rendered in advance needs ids that never change: it gives its own. */
export function templatePipeline(t: PipelineTemplate, uid = newUid): Pipeline {
  const line = (l: TemplateLine): Line => ({
    steps: l.steps.map((id) => toolStep(id, l.outputs?.[id], l.settings?.[id], uid())),
    ...(l.branches && branchesOf(l, l.branches)),
  });
  const branchesOf = (l: TemplateLine, from: TemplateBranch[]): Partial<Line> => {
    const branches = from.map((b) => ({ uid: uid(), ...(b.name && { name: b.name }), ...line(b) }));
    return { branches, ...(l.join && { join: { uid: uid(), steps: [], from: branches.map((b) => b.uid), keep: "all", maxP: JOIN_LIMIT.default } }) };
  };
  return { input: t.input, ...line(t) };
}

export function converterStep(c: Converter, acceptedLoss = false): Step {
  return { uid: newUid(), kind: "converter", converterId: c.id, acceptedLoss };
}

function ext(formatId: string): string {
  const f = getFormat(formatId);
  const e = f?.extensions[0] ?? `.${formatId}`;
  return e.replace(/\.gz$/, "");
}

/** With TMT labels, one file holds several samples: its line in the sheet lists the condition of each channel. */
function isLabelled(p: Pipeline): boolean {
  return allSteps(p).some((step) => stepOutput(step) === "tmt-table");
}

/** Every comparison of this pipeline puts the samples side by side, whatever their condition: a tree, a table of distances. */
function isUngrouped(p: Pipeline): boolean {
  const comparing = allSteps(p).filter(isComparison);
  return comparing.length > 0 && comparing.every((step) => step.kind === "tool" && !!getTool(step.toolId)?.ungrouped);
}

/** What the sample sheet of this pipeline holds, in a few words. */
export function sheetHelp(p: Pipeline): string {
  if (isLabelled(p)) {
    return "Its script reads a sheet with one line per file. Each file holds several samples: list the condition of every TMT channel, from the lightest to the heaviest, separated by commas. At least two conditions, with two channels each.";
  }
  if (p.input === "quant-report") {
    return "Its script reads a sheet with one line per sample, named like the run in the report. The same report can be given on every line. It needs two conditions, with at least two samples each.";
  }
  if (isUngrouped(p)) {
    return "Its script reads a sample sheet, with one line per sample, instead of a single input. It needs at least two samples. They are not split into groups, so write the same condition for all.";
  }
  return "Its script reads a sample sheet, with one line per sample, instead of a single input. It needs two conditions, with at least two samples each.";
}

/** Example of the sample sheet that the script of this pipeline reads. */
export function sampleSheetExample(p: Pipeline): string {
  const paired = isPaired(p);
  if (isLabelled(p)) {
    const channels = [...Array(5).fill("control"), ...Array(5).fill("treated")].join(",");
    return ["sample\tcondition\tfile", ...["mix1_F1", "mix1_F2"].map((s) => `${s}\t${channels}\t${s}${ext(p.input)}`)].join("\n") + "\n";
  }
  if (p.input === "quant-report") {
    const runs = ["control_1", "control_2", "treated_1", "treated_2"].map((s) => `${s}\t${s.split("_")[0]}\tevidence.txt`);
    return ["sample\tcondition\tfile", ...runs].join("\n") + "\n";
  }
  const e = ext(p.input);
  const ungrouped = isUngrouped(p);
  const rows = (ungrouped ? ["sample_1", "sample_2", "sample_3"] : ["control_1", "control_2", "treated_1", "treated_2"]).map((s) =>
    [s, ungrouped ? "all" : s.split("_")[0], ...(paired ? [`${s}_R1${e}`, `${s}_R2${e}`] : [`${s}${e}`])].join("\t"),
  );
  return [["sample", "condition", ...(paired ? ["reads_1", "reads_2"] : ["file"])].join("\t"), ...rows].join("\n") + "\n";
}

const ABSPATH = 'abspath() { case "$1" in /*) echo "$1" ;; *) echo "$PWD/$1" ;; esac; }';

/** The files of a sample and of its control, each of which goes through the steps before the comparison. */
function controlLines(p: Pipeline): string[] {
  const inputs = isPaired(p) ? ["INPUT1", "INPUT2"] : ["INPUT"];
  const e = ext(p.input);
  const names = isPaired(p) ? [`reads_1${e}`, `reads_2${e}`, `control_1${e}`, `control_2${e}`] : [`sample${e}`, `control${e}`];
  const n = names.length;
  return [
    `USAGE="usage: $0 ${names.map((x) => `<${x}>`).join(" ")} [reference.fasta] [annotation.gtf]"`,
    ABSPATH,
    ...[...inputs, ...inputs.map((v) => v.replace("INPUT", "CONTROL"))].map((v, i) => `${v}=$(abspath "\${${i + 1}:?$USAGE}")`),
    `REF=$(abspath "\${${n + 1}:-reference.fasta}")`,
    `ANNOT=$(abspath "\${${n + 2}:-annotation.gtf}")`,
    "SAMPLE=${SAMPLE:-sample}",
    "RUN=$PWD",
  ];
}

/** Reads the sample sheet, and stops now rather than after hours of work if the samples cannot be compared. */
function sampleSheetLines(p: Pipeline): string[] {
  return [
    "# This pipeline compares samples. Describe them in a tab-separated file, for example:",
    ...sampleSheetExample(p).trimEnd().split("\n").map((l) => `#   ${l}`),
    ...(isLabelled(p)
      ? [
          "# Each file holds several samples. Its condition column lists the condition of every TMT channel, from the lightest (126) to the",
          "# heaviest, separated by commas. Write empty for a channel that was not used, and pool for one that holds the same mix in every experiment.",
          "# The files mix1_F1, mix1_F2... are the fractions of one mixture. The condition of the first channel is the reference.",
        ]
      : p.input === "quant-report"
        ? [
            "# One report often holds all the samples: give the same file on each line. The sample is then the name of the run in the report,",
            "# or a part of it that no other run has. The condition of the first sample is the reference.",
          ]
        : isUngrouped(p)
          ? ["# The samples are not split into groups: write the same condition for all. Each sample gets its own folder of results."]
          : ["# The condition of the first sample is the reference. Each sample gets its own folder of results."]),
    ABSPATH,
    'SAMPLES=$(abspath "${1:?usage: $0 <samples.tsv> [reference.fasta] [annotation.gtf]}")',
    'REF=$(abspath "${2:-reference.fasta}")',
    'ANNOT=$(abspath "${3:-annotation.gtf}")',
    "RUN=$PWD",
    `awk -F'\\t' '{ sub(/\\r$/, "") } NR == 1 || $1 == "" { next }`,
    `  $1 !~ /^[A-Za-z0-9_][A-Za-z0-9_.-]*$/ { print "Sample names can only use letters, digits, _ . and -: " $1; bad = 1 }`,
    `  seen[$1]++ { print "This sample is listed twice: " $1; bad = 1 }`,
    `  NF < ${isPaired(p) ? 4 : 3} { print "A column is missing for " $1; bad = 1 }`,
    ...(isLabelled(p)
      ? [
          `  { mixture = $1; sub(/[_-][Ff][0-9]+$/, "", mixture); if (mixture in done) next; done[mixture] = 1; m = split($2, channel, ",")`,
          `    for (i = 1; i <= m; i++) { c = channel[i]; gsub(/^ +| +$/, "", c); if (tolower(c) != "empty" && tolower(c) != "pool") { if (!(c in n)) conditions++; n[c]++ } } }`,
          `  END { if (conditions < 2) { print "The channels need at least two conditions, separated by commas."; bad = 1 }`,
          `    for (c in n) if (n[c] < 2) { print "At least two channels are needed for: " c; bad = 1 }`,
        ]
      : isUngrouped(p)
        ? [`  { n++ }`, `  END { if (n < 2) { print "The sample sheet needs at least two samples."; bad = 1 }`]
        : [
          `  !($2 in n) { conditions++ } { n[$2]++ }`,
          `  END { if (conditions != 2) { print "The sample sheet needs exactly two conditions."; bad = 1 }`,
          `    for (c in n) if (n[c] < 2) { print "At least two samples are needed for: " c; bad = 1 }`,
        ]),
    `    exit bad }' "$SAMPLES" >&2`,
  ];
}

/** Splits `a && b` into its commands, but not inside quotes or brackets: an awk program or a $(…) stays whole. */
function splitCommands(line: string): string[] {
  const parts: string[] = [];
  let quote = "";
  let depth = 0;
  let start = 0;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === "\\" && quote !== "'") i++;
    else if (quote) {
      if (c === quote) quote = "";
    } else if (c === "'" || c === '"') quote = c;
    else if (c === "(" || c === "{") depth++;
    else if (c === ")" || c === "}") depth--;
    else if (depth === 0 && line.startsWith(" && ", i)) {
      parts.push(line.slice(start, i));
      start = i + 4;
      i += 3;
    }
  }
  return [...parts, line.slice(start)];
}

/** Shell functions for the tools that need a database. A database is downloaded once and serves all the later runs. */
const DATABASE_FUNCTIONS = `# Databases are downloaded once and kept in this folder for the next runs, unless you set DATABASES.
DATABASES=\${DATABASES:-$HOME/pipeomics_databases}
# get_database <name> <folder of this run> <command that downloads it into the current folder>
get_database() {
  local kept="$DATABASES/$1" link="$2"
  shift 2
  if [ -e "$link" ] && [ ! -L "$link" ]; then
    echo "The folder $link is already here. Rename it, or choose your own database in the step." >&2
    exit 1
  fi
  # A link left behind by a database that was deleted by hand.
  if [ -L "$kept" ] && [ ! -e "$kept" ]; then rm "$kept"; fi
  if [ ! -e "$kept" ]; then
    echo "Downloading a database to $kept" >&2
    mkdir -p "$kept.part"
    ( cd "$kept.part"; "$@" )
    mv "$kept.part" "$kept"
  fi
  ln -sfn "$kept" "$link"
}
# download <address>: an interrupted download goes on where it stopped. An archive is opened.
download() {
  local file
  file=$(basename "$1")
  if [ ! -e "$file" ]; then
    curl -fL --retry 5 -C - -o "$file.part" "$1"
    mv "$file.part" "$file"
  fi
  case "$file" in *.tar.gz | *.tgz) tar -xzf "$file" && rm "$file" ;; *.tar.bz2) tar -xjf "$file" && rm "$file" ;; esac
}
# blast_database <name>: an NCBI database (swissprot, nr…), from their mirror on Amazon S3. Needs BLAST+.
blast_database() {
  update_blastdb.pl --source aws --decompress "$1"
  echo "$1" > name.txt
}
# nextclade_dataset <name>: the reference and the known clades of one virus.
nextclade_dataset() {
  nextclade dataset get --name "$1" --output-dir .
}
own_database() {
  [ -e "$1" ] || { echo "Put your database in $PWD/$1 first." >&2; exit 1; }
}
`;

/** With branches, each one works in its own folder: what the user put next to the script is found from there too. */
const OWN_DATABASE_FROM_BRANCH = `own_database() {
  if [ ! -e "$1" ] && [ -e "$RUN/$1" ]; then ln -sfn "$RUN/$1" "$1"; fi
  [ -e "$1" ] || { echo "Put your database in $RUN/$1 first." >&2; exit 1; }
}
`;

/** DAS Tool scores the bins of every method, and keeps the best version of each genome. Every bin keeps the name of its method. */
function mergeBins(files: { method: string; file: string }[], contigs: string, table: string, title: string): string[] {
  const methods = files.map((f) => ({ ...f, id: f.method.replace(/[^A-Za-z0-9]/g, "") }));
  return [
    `${title} of ${files.map((f) => f.method).join(", ")}, with DAS Tool`,
    "# Install DAS Tool in the same conda environment as the tools above: in separate ones, their versions of Perl and R get in each other's way.",
    ...methods.map(({ id, file }) => `awk -F'\\t' -v OFS='\\t' 'NR > 1 { print $1, "${id}_" $2 }' ${file} > ${id}.tsv`),
    "rm -rf merged_*",
    `DAS_Tool -i ${methods.map((m) => `${m.id}.tsv`).join(",")} -l ${methods.map((m) => m.id).join(",")} -c ${contigs} -o merged -t "$THREADS" --write_bins --write_bin_evals || true`,
    'if ! ls merged_DASTool_bins/*.fa > /dev/null 2>&1; then',
    "  if [ -e merged_DASTool.log ]; then",
    '    echo "DAS Tool kept no genome. Its reasons are in $PWD/merged_DASTool.log" >&2',
    "  else",
    '    echo "DAS Tool could not start. Its error is just above." >&2',
    "  fi",
    "  exit 1",
    "fi",
    "# Which genome each contig goes to. The genomes are in merged_DASTool_bins, and their scores in merged_DASTool_summary.tsv.",
    `awk -v OFS='\\t' 'BEGIN { print "contig", "bin" } /^>/ { n = FILENAME; sub(/.*\\//, "", n); sub(/[.]fa$/, "", n); print substr($1, 2), n }' merged_DASTool_bins/*.fa > ${table}`,
  ];
}

/** A tool name comes from the catalog, but it can hold spaces or signs that the shell reads. */
const quoted = (text: string) => (/^[\w.+-]+$/.test(text) ? text : `'${text.replaceAll("'", "")}'`);

/** The place of the script in a line, with the data that waits there for the next step. */
interface Place {
  line: Line;
  label: string;
  /** Of the branch. */
  name: string;
  /** The folders of the branches beside this one, whose logs are not its own. */
  others: string[];
  /** Folders of the branches, from the folder of the run or of the sample. */
  folders: string[];
  next: number;
  /** The data on its way to the next step: one file, or two for paired reads. */
  current: string[];
  format: string;
  /** The reads that the contigs are made from, by their full names. */
  reads: string[];
  /** Since the last tool, to keep file names unique. */
  conversions: number;
  /** The file of the control sample, after the step that reads it. */
  controlFile: string;
}

/**
 * A shell script that runs the pipeline. The shared steps run once, then each branch runs in a folder of its own
 * (branch_A, branch_B…). When samples are compared, or a control is used, the steps before that run once per sample.
 */
export function toShellScript(p: Pipeline, name = "pipeline"): string {
  const paired = isPaired(p);
  const steps = allSteps(p);
  const branched = !!p.branches;
  const comparing = steps.some(isComparison);
  const controlled = !comparing && usesControl(p);
  /** Where the samples come together: the steps before it run once per sample. */
  const gathers = (step: Step) => (comparing ? isComparison(step) : controlled && readsControl(p, step));
  const lines = ["#!/usr/bin/env bash", `# ${name}, generated by PipeOmics`, "# Check each command and adjust parameters before running it on real data.", "set -euo pipefail", ""];
  if (comparing) {
    lines.push(...sampleSheetLines(p));
  } else if (controlled) {
    lines.push(...controlLines(p));
  } else if (paired) {
    lines.push(
      'USAGE="usage: $0 <reads_1.fastq> <reads_2.fastq> [reference.fasta] [annotation.gtf]"',
      "INPUT1=${1:?$USAGE}",
      "INPUT2=${2:?$USAGE}",
      "REF=${3:-reference.fasta}",
      "ANNOT=${4:-annotation.gtf}",
      "SAMPLE=${SAMPLE:-sample}",
    );
  } else {
    lines.push(
      `INPUT=\${1:?usage: $0 <input${ext(p.input)}> [reference.fasta] [annotation.gtf]}`,
      "REF=${2:-reference.fasta}",
      "ANNOT=${3:-annotation.gtf}",
      "SAMPLE=${SAMPLE:-sample}",
    );
  }
  if (branched && !comparing && !controlled) {
    // Each branch works in its own folder, so the files must be found from anywhere.
    const start = lines.findIndex((l) => /^INPUT1?=/.test(l));
    for (let i = start; i < lines.length; i++) lines[i] = lines[i].replace(/^(INPUT[12]?|REF|ANNOT)=(.*)$/, '$1=$(abspath "$2")');
    lines.splice(start, 0, ABSPATH);
    lines.push("RUN=$PWD");
  }
  const uses = (placeholder: string) =>
    steps.some((step) => {
      const tool = step.kind === "tool" ? getTool(step.toolId) : undefined;
      return !!tool && JSON.stringify([tool.command, tool.commandFrom, tool.pairedCommand, tool.prepare]).includes(placeholder);
    });
  if (uses("{sets}")) lines.push("# The gene sets to look for (GMT format), unless you set GENE_SETS.", branched ? 'GENE_SETS=$(abspath "${GENE_SETS:-gene_sets.gmt}")' : "GENE_SETS=${GENE_SETS:-gene_sets.gmt}");
  if (uses("{threads}")) lines.push("# Every core of the machine, unless you set THREADS.", "THREADS=${THREADS:-$(getconf _NPROCESSORS_ONLN)}");
  lines.push("");

  const numbers = stepNumbers(p);

  // One command per line: `set -e` does not stop the script when the first half of `a && b` fails.
  const commands = (template: string) =>
    splitCommands(
      template
      .replaceAll("{ref}", '"$REF"')
      .replaceAll("{refbase}", '"${REF%.*}"')
      .replaceAll("{annot}", '"$ANNOT"')
      .replaceAll("{sets}", '"$GENE_SETS"')
      .replaceAll("{threads}", '"$THREADS"')
    );

  const withSettings = (template: string, step: Step) =>
    stepSettings(p, step)
      .reduce((c, t) => c.replaceAll(`{set.${t.setting.id}}`, () => settingText(t, settingValues(p, step, t.setting))), template)
      .replaceAll(/\{set\.\w+\}/g, ""); // settings that do not matter here
  const prepareLines = (step: Step) => {
    const prepare = step.kind === "tool" && getTool(step.toolId)?.prepare;
    return prepare ? commands(withSettings(prepare, step)) : [];
  };
  if (steps.some((step) => prepareLines(step).some((line) => /^(get|own)_database /.test(line)))) {
    lines.push(branched ? DATABASE_FUNCTIONS.replace(/own_database\(\) \{[^]*?\n\}\n/, () => OWN_DATABASE_FROM_BRANCH) : DATABASE_FUNCTIONS);
  }

  const inputs = paired ? ["INPUT1", "INPUT2"] : ["INPUT"];
  const home = (folders: string[]) => ["$RUN", ...folders].join("/");
  /** The folder of a line while the samples are handled one by one. */
  const sampleHome = (folders: string[]) => ["$RUN", comparing ? "$SAMPLE" : "$ROLE", ...folders].join("/");
  /** A file of this folder, named so that it can be read from any other folder. */
  const from = (folder: string, file: string) => (/^"?\$/.test(file) ? file : `"${folder}/${file}"`);
  /** The file that each step wrote, once the samples have come together. */
  const written = new Map<string, string>();
  /** The file that each step read. */
  const readFrom = new Map<string, string>();
  /** Contigs that already have their reads aligned to them. */
  const aligned = new Set<string>();
  const tableOf = (place: Place) => `step${numbers.get(place.line.steps[place.next].uid)}_samples.tsv`;

  const writeStep = (place: Place, step: Step, perSample: boolean) => {
    const { current, format, folders, controlFile } = place;
    const number = numbers.get(step.uid);
    place.conversions = step.kind === "tool" ? 0 : place.conversions + 1;
    const prefix = step.kind === "tool" ? `step${number}` : `step${number}_conv${place.conversions}`;
    const base = `${prefix}_${step.kind === "tool" ? step.toolId : step.converterId}`;
    const out = `${base}${ext(stepOutput(step))}`;
    const outs = [1, 2].map((n) => `${base}_${n}${ext(stepOutput(step))}`);
    const tool = step.kind === "tool" ? getTool(step.toolId) : undefined;
    const template =
      (current.length === 1 && tool?.commandFrom?.[format]) ||
      (paired && pairedCommand(step, current.length === 2)) || (step.kind === "tool" ? tool?.command : getConverter(step.converterId)?.command) || "";
    // What a tool prepares is kept with its branch. The other files come from the user, next to the script.
    const prepared = !!tool?.prepare?.length;
    const shared = perSample || (folders.length > 0 && !prepared) ? `"$RUN"/${prepared && folders.length ? `${folders.join("/")}/` : ""}` : "";
    // A branch also reports the steps that it shares with the others.
    const fullName = (file: string) => (branched || comparing || controlled ? from((perSample ? sampleHome : home)(folders), file) : file);
    const contigs = fullName(current[0]);
    // Beside the contigs, so that every branch finds it.
    const readsFile = contigs.replace(/([.]\w+)?("?)$/, "_reads.bam$2");
    if (alignsReads(p, step) && !aligned.has(contigs)) {
      aligned.add(contigs);
      const long = sharedSettings(p).find((s) => s.id === LONG_READS.id);
      const preset = long ? settingText({ setting: long, text: { "nanopore-r9": "map-ont", "nanopore-r10": "lr:hq", hifi: "map-hifi" } }, p.settings) : "sr";
      lines.push(
        "# The reads aligned to the contigs: they tell how deep each contig was read. Needs minimap2 and samtools.",
        `minimap2 -ax ${preset} -t "$THREADS" ${contigs} ${place.reads.join(" ")} | samtools sort -@ "$THREADS" -o ${readsFile}`,
        "",
      );
    }
    const logs = [folders.length ? `"${(perSample ? sampleHome : home)([])}"` : ".", ...place.others.map((o) => `--ignore ${o}`)].join(" ");
    lines.push(
      step.kind === "tool"
        ? `# Step ${number}: ${stepName(step)} (${isReportOnly(step) ? "report only, the data continues unchanged" : `${formatName(stepOutput(step))} out`})`
        : `# Format conversion: ${stepName(step)}`,
    );
    if (isLossy(step)) lines.push(`# WARNING: lossy conversion. ${getConverter((step as { converterId: string }).converterId)?.loss}`);
    const settings = stepSettings(p, step);
    if (settings.length) {
      const shown = settings.map(({ setting }) => `${setting.label}: ${settingLabel(setting, settingValues(p, step, setting))}`);
      lines.push(`# Settings: ${shown.join("; ")}`);
    }
    if (!perSample) lines.push(...prepareLines(step));
    if (tool?.script) lines.push(`cat > ${tool.script.name} <<'END_OF_SCRIPT'`, tool.script.code.trimEnd(), "END_OF_SCRIPT");
    if (template.includes("{outdir}")) lines.push(`mkdir -p ${prefix}_out`);
    lines.push(
      ...commands(
        withSettings(template, step)
          .replaceAll("{control}", () => controlFile)
          .replaceAll("{annot}", () => (alignsReads(p, step) ? readsFile : "{annot}"))
          .replaceAll("{format}", tool?.formatOptions?.[stepOutput(step)] ?? "")
          .replaceAll("{logs}", () => logs)
          .replaceAll("{in1}", () => current[0])
          .replaceAll("{in2}", () => current[1] ?? "")
          .replaceAll("{out1}", outs[0])
          .replaceAll("{out2}", outs[1])
          .replaceAll("{in}", () => current[0])
          .replaceAll("{out}", out)
          // Closes the quote around it, if any: a variable is not read inside single quotes.
          .replaceAll(/'[^']*'/g, (quoted) => quoted.replaceAll("{sample}", `'"$SAMPLE"'`))
          .replaceAll("{sample}", '"$SAMPLE"')
          .replaceAll("{shared}", () => shared)
          .replaceAll("{outdir}", `${prefix}_out`),
      ),
    );
    const ownName = tool?.outputFiles?.[stepOutput(step)];
    if (ownName) lines.push(`cp ${ownName} ${out}`);
    lines.push("");
    if (!perSample) {
      written.set(step.uid, from(home(folders), out));
      readFrom.set(step.uid, contigs);
    }
    if (!isReportOnly(step)) {
      place.current = template.includes("{out1}") ? outs : [out];
      place.format = stepOutput(step);
      if (place.format === "fastq") place.reads = place.current.map(fullName);
    }
  };

  const branchesOf = (place: Place): Place[] => {
    const names = branchNames(place.line);
    const labels = names.map((_, i) => branchLabel(place.label, i));
    return (place.line.branches ?? []).map((line, i) => ({
      ...place,
      line,
      label: labels[i],
      name: names[i],
      folders: [...place.folders, `branch_${labels[i]}`],
      others: [...place.others, ...labels.filter((_, j) => j !== i).map((l) => `branch_${l}`)],
      next: 0,
      conversions: 0,
    }));
  };

  const open = ({ label, name, folders }: Place, perSample: boolean) => {
    const into = (perSample ? sampleHome : home)(folders);
    lines.push(`# ==== Branch ${label}: ${name.replace(/\s+/g, " ")}`, `mkdir -p "${into}"`, `cd "${into}"`, "");
  };

  /** Runs a line and its branches. Per sample, it stops where the samples come together, and gives those places back. */
  const run = (place: Place, perSample: boolean): Place[] => {
    const { line, folders } = place;
    const folder = (perSample ? sampleHome : home)(folders);
    for (; place.next < line.steps.length; place.next++) {
      const step = line.steps[place.next];
      if (perSample && gathers(step)) {
        if (comparing) {
          const [file] = place.current;
          lines.push(`printf '%s\\t%s\\t%s\\n' "$SAMPLE" "$CONDITION" ${file.startsWith('"$') ? file : `"$PWD/${file}"`} >> "${home(folders)}/${tableOf(place)}"`);
          if (branched) lines.push("");
        }
        return [place];
      }
      writeStep(place, step, perSample);
    }
    return branchesOf(place).flatMap((branch) => {
      const inside = { ...branch, current: place.current.map((f) => from(folder, f)) };
      const { steps } = inside.line;
      // Nothing to do yet for a control and its sample when the branch starts with their comparison.
      if (perSample && controlled && steps.length > 0 && gathers(steps[0])) return [inside];
      open(inside, perSample);
      return run(inside, perSample);
    });
  };

  /** Once every branch is done, compares their lists, then goes on with what the rule keeps. */
  const joinLists = (place: Place) => {
    const { line, label } = place;
    const branches = branchesOf(place);
    branches.forEach(joinLists);
    if (!line.join) return;
    const { kind, lists } = joinedLists(p, line, branches.map((b) => b.label));
    const files = lists.flatMap(({ step, method }) => (written.has(step.uid) ? [{ method, file: written.get(step.uid)! }] : []));
    if (files.length < 2) {
      lines.push(`# The branches${label && ` of ${label}`} could not be joined: fewer than two of them give a list to compare.`, "");
      return;
    }
    const number = numbers.get(line.join.uid);
    const { name: title, outputs } = JOINS[kind];
    const table = `step${number}_${kind === "bins" ? "merged" : "compared"}.${outputs[0]}`;
    const limit = settingText({ setting: JOIN_LIMIT, text: "{value}" }, { [JOIN_LIMIT.id]: line.join.maxP });
    const rule = ruleOf({ keep: line.join.keep, from: files.map((f) => f.file) });
    const into: Place = { ...place, line: line.join, folders: [...place.folders, "joined"], others: [], next: 0, current: [table], format: outputs[0], conversions: 0 };
    lines.push(
      `# ==== Branches ${lists.map((l) => l.label).join(", ")} joined`,
      `mkdir -p "${home(into.folders)}"`,
      `cd "${home(into.folders)}"`,
      "",
      ...(kind === "bins" ? mergeBins(files, readFrom.get(lists[0].step.uid)!, table, `# Step ${number}: ${title.toLowerCase()}`) : [
        `# Step ${number}: ${title.toLowerCase()} of ${kind} (${{ all: "found by all the methods", two: "found by at least two methods", one: "found by at least one method" }[rule]})`,
        "cat > compare_lists.R <<'END_OF_SCRIPT'",
        JOIN_SCRIPT.trimEnd(),
        "END_OF_SCRIPT",
        `Rscript compare_lists.R ${kind} ${rule} ${limit} ${table} step${number}_overlap.${outputs[1]} \\`,
        ...files.map(({ method, file }, i) => `  ${quoted(method)}=${file}${i < files.length - 1 ? " \\" : ""}`),
      ]),
      "",
    );
    run(into, false);
  };

  /** The steps before the samples come together, with the folders of their branch, and the places where they do. */
  const before: { step: Step; folders: string[] }[] = [];
  const meetings: Place[] = [];
  const start: Place = { line: p, label: "", name: "", others: [], folders: [], next: 0, current: inputs.map((v) => `"$${v}"`), format: p.input, reads: inputs.map((v) => `"$${v}"`), conversions: 0, controlFile: '"$CONTROL"' };
  const look = (place: Place) => {
    for (const [i, step] of place.line.steps.entries()) {
      if (gathers(step)) return void meetings.push({ ...place, next: i });
      before.push({ step, folders: place.folders });
    }
    branchesOf(place).forEach(look);
  };
  if (comparing || controlled) look(start);

  // A control that is compared from the start needs no loop: both files are the user's.
  if (!comparing && !(controlled && before.length)) {
    run(start, false);
    joinLists(start);
    return lines.join("\n");
  }

  let folder = "";
  const enter = (folders: string[]) => {
    if (folders.join("/") === folder) return;
    folder = folders.join("/");
    lines.push(...(folder ? [`mkdir -p "${home(folders)}"`] : []), `cd "${home(folders)}"`);
  };
  for (const { step, folders } of before) {
    const prepare = prepareLines(step);
    if (!prepare.length) continue;
    enter(folders);
    lines.push(`# Once for ${comparing ? "all samples" : "the sample and its control"}: ${stepName(step)}`, ...prepare, "");
  }
  if (comparing) {
    for (const place of meetings) {
      enter(place.folders);
      lines.push(`printf 'sample\\tcondition\\tfile\\n' > ${tableOf(place)}`);
    }
    enter([]);
    lines.push(
      "# The sheet is read on its own channel (3), so that no tool can swallow the list of samples.",
      `while IFS=$'\\t' read -r SAMPLE CONDITION ${inputs.join(" ")} <&3 || [ -n "$SAMPLE" ]; do`,
      '[ -n "$SAMPLE" ] || continue',
      ...inputs.map((v) => `${v}=$(abspath "$${v}")`),
      'echo "== Sample $SAMPLE" >&2',
      'mkdir -p "$SAMPLE"',
      'cd "$SAMPLE"',
      "",
    );
  } else {
    enter([]);
    lines.push(
      "# The sample and its control go through the same steps, each in its own folder.",
      "NAME=$SAMPLE",
      ...inputs.map((v) => `SAMPLE_${v}=$${v}`),
      "for ROLE in sample control; do",
      'if [ "$ROLE" = control ]; then',
      '  SAMPLE="${NAME}_control"',
      ...inputs.map((v) => `  ${v}=$${v.replace("INPUT", "CONTROL")}`),
      "fi",
      'echo "== $SAMPLE" >&2',
      'mkdir -p "$RUN/$ROLE"',
      'cd "$RUN/$ROLE"',
      "",
    );
  }
  const waiting = run(start, true);
  lines.push('cd "$RUN"', ...(comparing ? [`done 3< <(tail -n +2 "$SAMPLES" | tr -d '\\r')`] : ["done", "SAMPLE=$NAME"]), "");

  for (const place of waiting) {
    if (comparing) {
      place.current = [tableOf(place)];
    } else {
      const [file] = place.current;
      const role = (r: string) => (file.startsWith('"$RUN') ? file.replace("$ROLE", r) : place.folders.length ? `"${["$RUN", r, ...place.folders].join("/")}/${file}"` : `${r}/${file}`);
      const untouched = file.startsWith('"$INPUT'); // only reports so far: the data is still the user's file
      place.controlFile = untouched ? '"$CONTROL"' : role("control");
      place.current = [untouched ? '"$SAMPLE_INPUT"' : role("sample")];
    }
    if (place.folders.length) open(place, false);
    run(place, false);
  }
  joinLists(start);
  return lines.join("\n");
}

const shortText = (v: unknown): v is string => typeof v === "string" && v.length <= 100;

/** Keeps short texts only. Whether a value fits its setting is checked each time it is used. */
function cleanSettings(value: unknown): { settings?: SettingValues } {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const kept = Object.entries(value).filter((e): e is [string, string] => shortText(e[0]) && shortText(e[1])).slice(0, 20);
  return kept.length ? { settings: Object.fromEntries(kept) } : {};
}

/**
 * Checks a pipeline that comes from outside (a request, the database). Returns null when it is malformed.
 * A tool that has left the catalog is kept: the builder shows it as incompatible.
 */
export function parsePipeline(value: unknown): Pipeline | null {
  if (!value || typeof value !== "object") return null;
  const { input, paired, settings } = value as Record<string, unknown>;
  const line = parseLine(value, 0);
  if (!shortText(input) || !line || allSteps(line).length > 200) return null;
  return { input, ...line, ...(paired === true && { paired }), ...cleanSettings(settings) };
}

function parseLine(value: unknown, depth: number): Line | null {
  const { steps, branches, join } = value as Record<string, unknown>;
  if (!Array.isArray(steps) || steps.length > 200) return null;
  const clean: Step[] = [];
  for (const s of steps as Record<string, unknown>[]) {
    if (!s || !shortText(s.uid)) return null;
    if (s.kind === "tool" && shortText(s.toolId) && shortText(s.output)) {
      clean.push({ uid: s.uid, kind: "tool", toolId: s.toolId, output: s.output, ...cleanSettings(s.settings) });
    } else if (s.kind === "converter" && shortText(s.converterId)) {
      clean.push({ uid: s.uid, kind: "converter", converterId: s.converterId, acceptedLoss: s.acceptedLoss === true });
    } else return null;
  }
  if (branches === undefined) return join === undefined ? { steps: clean } : null;
  if (!Array.isArray(branches) || branches.length < 2 || branches.length > MAX_BRANCHES || depth >= MAX_DEPTH) return null;
  const parsed: Branch[] = [];
  for (const b of branches as Record<string, unknown>[]) {
    const line = b && typeof b === "object" && shortText(b.uid) ? parseLine(b, depth + 1) : null;
    if (!line) return null;
    parsed.push({ uid: b.uid as string, ...(shortText(b.name) && { name: b.name }), ...line });
  }
  if (join === undefined) return { steps: clean, branches: parsed };
  const joined = parseJoin(join, parsed);
  return joined && { steps: clean, branches: parsed, join: joined };
}

function parseJoin(value: unknown, branches: Branch[]): Join | null {
  if (!value || typeof value !== "object") return null;
  const { uid, from, keep, maxP } = value as Record<string, unknown>;
  const line = parseLine(value, MAX_DEPTH);
  const rule = JOIN_RULES.find((r) => r === keep);
  if (!line || !rule || !shortText(uid) || !shortText(maxP) || !Array.isArray(from)) return null;
  const known = branches.map((b) => b.uid).filter((b) => from.includes(b));
  return known.length > 1 ? { uid, from: known, keep: rule, maxP, steps: line.steps } : null;
}
