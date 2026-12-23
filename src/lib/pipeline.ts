import { converters, getConverter, getFormat, getTool, impossibleReason, formatName } from "./catalog";
import type { Converter, Tool } from "./types";

export type Step =
  | { uid: string; kind: "tool"; toolId: string; output: string }
  | { uid: string; kind: "converter"; converterId: string; acceptedLoss?: boolean };

export interface Pipeline {
  input: string;
  steps: Step[];
  /** The FASTQ input is paired-end reads, in two files. */
  paired?: boolean;
}

export function isPaired(p: Pipeline): boolean {
  return p.input === "fastq" && !!p.paired;
}

/** The pipeline compares samples: its input is a sample sheet, and the steps before the comparison run once per sample. */
export function comparesSamples(p: Pipeline): boolean {
  return p.steps.some(isComparison);
}

function isComparison(step: Step): boolean {
  return step.kind === "tool" && !!getTool(step.toolId)?.comparesSamples;
}

/** The step's command for paired-end reads, when it fits the data that arrives: two files, or one made from pairs. */
function pairedCommand(step: Step, twoFiles: boolean): string | undefined {
  const command = step.kind === "tool" ? getTool(step.toolId)?.pairedCommand : undefined;
  return command?.includes("{in1}") === twoFiles ? command : undefined;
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
 * Position of each step as the user counts them: tools are numbered 1, 2, 3…, and a converter
 * has no number of its own. It carries the number of the tool before it (0 at the start).
 */
export function toolNumbers(steps: Step[]): number[] {
  let n = 0;
  return steps.map((s) => (s.kind === "tool" ? ++n : n));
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

export interface Analysis {
  links: Link[];
  /** Format of the data that continues after each step. */
  passedOn: string[];
  /** What the pipeline produces: its data, and the reports written along the way. */
  results: string[];
  ready: boolean;
  lossySteps: Step[];
}

export function analyse(p: Pipeline): Analysis {
  let fmt = p.input;
  const links: Link[] = [];
  const passedOn: string[] = [];
  const reports = new Set<string>();
  let logs = false; // an earlier tool wrote logs that MultiQC can collect
  let produced = false; // the data is no longer just the user's input
  let twoFiles = isPaired(p); // the reads travel as two files
  for (const step of p.steps) {
    const readsLogs = logs && stepAccepts(step).includes("qc-logs");
    const oneFileOnly = twoFiles && !readsLogs && !pairedCommand(step, true);
    const direct: Link = oneFileOnly
      ? { status: "blocked", format: fmt, reason: `${stepName(step)} cannot take paired reads (two files) in the builder yet. Remove this step, or set the input to one file.` }
      : analyseLink(fmt, step);
    // MultiQC collects the logs of all earlier tools, whatever data is being passed on.
    links.push(direct.status !== "ok" && readsLogs ? { status: "ok", format: "qc-logs" } : direct);
    if (isReportOnly(step)) {
      reports.add(stepOutputs(step)[0]);
    } else {
      fmt = stepOutput(step);
      produced = true;
      twoFiles = twoFiles && !!pairedCommand(step, true)?.includes("{out1}");
    }
    if (stepOutputs(step).includes("qc-logs")) logs = true;
    passedOn.push(fmt);
  }
  return {
    links,
    passedOn,
    results: [...new Set(produced ? [fmt, ...reports] : reports)],
    ready: p.steps.length > 0 && links.every((l) => l.status === "ok"),
    lossySteps: p.steps.filter(isLossy),
  };
}

/** A tool step, using the tool's main (first) output by default. */
export function toolStep(toolId: string): Step {
  return { uid: newUid(), kind: "tool", toolId, output: getTool(toolId)?.outputs[0] ?? "" };
}

export function converterStep(c: Converter, acceptedLoss = false): Step {
  return { uid: newUid(), kind: "converter", converterId: c.id, acceptedLoss };
}

function ext(formatId: string): string {
  const f = getFormat(formatId);
  const e = f?.extensions[0] ?? `.${formatId}`;
  return e.replace(/\.gz$/, "");
}

/** Example of the sample sheet that the script of this pipeline reads. */
export function sampleSheetExample(p: Pipeline): string {
  const paired = isPaired(p);
  const e = ext(p.input);
  const rows = ["control_1", "control_2", "treated_1", "treated_2"].map((s) =>
    [s, s.split("_")[0], ...(paired ? [`${s}_R1${e}`, `${s}_R2${e}`] : [`${s}${e}`])].join("\t"),
  );
  return [["sample", "condition", ...(paired ? ["reads_1", "reads_2"] : ["file"])].join("\t"), ...rows].join("\n") + "\n";
}

/** Reads the sample sheet, and stops now rather than after hours of work if the samples cannot be compared. */
function sampleSheetLines(p: Pipeline): string[] {
  return [
    "# This pipeline compares samples. Describe them in a tab-separated file, for example:",
    ...sampleSheetExample(p).trimEnd().split("\n").map((l) => `#   ${l}`),
    "# The condition of the first sample is the reference. Each sample gets its own folder of results.",
    'abspath() { case "$1" in /*) echo "$1" ;; *) echo "$PWD/$1" ;; esac; }',
    'SAMPLES=$(abspath "${1:?usage: $0 <samples.tsv> [reference.fasta] [annotation.gtf]}")',
    'REF=$(abspath "${2:-reference.fasta}")',
    'ANNOT=$(abspath "${3:-annotation.gtf}")',
    "RUN=$PWD",
    `awk -F'\\t' '{ sub(/\\r$/, "") } NR == 1 || $1 == "" { next }`,
    `  $1 !~ /^[A-Za-z0-9_][A-Za-z0-9_.-]*$/ { print "Sample names can only use letters, digits, _ . and -: " $1; bad = 1 }`,
    `  seen[$1]++ { print "This sample is listed twice: " $1; bad = 1 }`,
    `  NF < ${isPaired(p) ? 4 : 3} { print "A column is missing for " $1; bad = 1 }`,
    `  !($2 in n) { conditions++ } { n[$2]++ }`,
    `  END { if (conditions != 2) { print "The sample sheet needs exactly two conditions."; bad = 1 }`,
    `    for (c in n) if (n[c] < 2) { print "At least two samples are needed for: " c; bad = 1 }`,
    `    exit bad }' "$SAMPLES" >&2`,
  ];
}

/** A shell script that runs the pipeline. */
export function toShellScript(p: Pipeline, name = "pipeline"): string {
  const paired = isPaired(p);
  const comparison = p.steps.findIndex(isComparison);
  const lines = ["#!/usr/bin/env bash", `# ${name}, generated by PipeOmics`, "# Check each command and adjust parameters before running it on real data.", "set -euo pipefail", ""];
  if (comparison >= 0) {
    lines.push(...sampleSheetLines(p));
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
  const uses = (placeholder: string) =>
    p.steps.some((step) => {
      const tool = step.kind === "tool" ? getTool(step.toolId) : undefined;
      return !!tool && JSON.stringify([tool.command, tool.commandFrom, tool.pairedCommand, tool.prepare]).includes(placeholder);
    });
  if (uses("{sets}")) lines.push("# The gene sets to look for (GMT format), unless you set GENE_SETS.", "GENE_SETS=${GENE_SETS:-gene_sets.gmt}");
  if (uses("{threads}")) lines.push("# Every core of the machine, unless you set THREADS.", "THREADS=${THREADS:-$(getconf _NPROCESSORS_ONLN)}");
  lines.push("");

  // The data on its way to the next step: one file, or two for paired reads.
  let current = paired ? ['"$INPUT1"', '"$INPUT2"'] : ['"$INPUT"'];
  let format = p.input;
  const numbers = toolNumbers(p.steps);
  let conversions = 0; // since the last tool, to keep file names unique
  let table = ""; // the samples to compare, with the file that the last step before the comparison wrote for each

  // One command per line: `set -e` does not stop the script when the first half of `a && b` fails.
  const commands = (template: string) =>
    template
      .replaceAll("{ref}", '"$REF"')
      .replaceAll("{refbase}", '"${REF%.*}"')
      .replaceAll("{annot}", '"$ANNOT"')
      .replaceAll("{sets}", '"$GENE_SETS"')
      .replaceAll("{threads}", '"$THREADS"')
      .split(" && ");

  if (comparison >= 0) {
    const inputs = paired ? ["INPUT1", "INPUT2"] : ["INPUT"];
    table = `step${numbers[comparison]}_samples.tsv`;
    for (const step of p.steps.slice(0, comparison)) {
      const prepare = step.kind === "tool" && getTool(step.toolId)?.prepare;
      if (prepare) lines.push(`# Once for all samples: ${stepName(step)}`, ...commands(prepare), "");
    }
    lines.push(
      `printf 'sample\\tcondition\\tfile\\n' > ${table}`,
      "# The sheet is read on its own channel (3), so that no tool can swallow the list of samples.",
      `while IFS=$'\\t' read -r SAMPLE CONDITION ${inputs.join(" ")} <&3 || [ -n "$SAMPLE" ]; do`,
      '[ -n "$SAMPLE" ] || continue',
      ...inputs.map((v) => `${v}=$(abspath "$${v}")`),
      'echo "== Sample $SAMPLE" >&2',
      'mkdir -p "$SAMPLE"',
      'cd "$SAMPLE"',
      "",
    );
  }
  p.steps.forEach((step, i) => {
    const perSample = i < comparison;
    if (i === comparison) {
      const file = current[0].startsWith('"$') ? current[0] : `"$PWD/${current[0]}"`;
      lines.push(`printf '%s\\t%s\\t%s\\n' "$SAMPLE" "$CONDITION" ${file} >> "$RUN/${table}"`, 'cd "$RUN"', `done 3< <(tail -n +2 "$SAMPLES" | tr -d '\\r')`, "");
      current = [table];
    }
    conversions = step.kind === "tool" ? 0 : conversions + 1;
    const prefix = step.kind === "tool" ? `step${numbers[i]}` : `step${numbers[i]}_conv${conversions}`;
    const base = `${prefix}_${step.kind === "tool" ? step.toolId : step.converterId}`;
    const out = `${base}${ext(stepOutput(step))}`;
    const outs = [1, 2].map((n) => `${base}_${n}${ext(stepOutput(step))}`);
    const tool = step.kind === "tool" ? getTool(step.toolId) : undefined;
    const template =
      (current.length === 1 && tool?.commandFrom?.[format]) ||
      (paired && pairedCommand(step, current.length === 2)) || (step.kind === "tool" ? tool?.command : getConverter(step.converterId)?.command) || "";
    lines.push(
      step.kind === "tool"
        ? `# Step ${numbers[i]}: ${stepName(step)} (${isReportOnly(step) ? "report only, the data continues unchanged" : `${formatName(stepOutput(step))} out`})`
        : `# Format conversion: ${stepName(step)}`,
    );
    if (isLossy(step)) lines.push(`# WARNING: lossy conversion. ${getConverter((step as { converterId: string }).converterId)?.loss}`);
    if (tool?.prepare && !perSample) lines.push(...commands(tool.prepare));
    if (tool?.script) lines.push(`cat > ${tool.script.name} <<'END_OF_SCRIPT'`, tool.script.code.trimEnd(), "END_OF_SCRIPT");
    if (template.includes("{outdir}")) lines.push(`mkdir -p ${prefix}_out`);
    lines.push(
      ...commands(
        template
          .replaceAll("{format}", tool?.formatOptions?.[stepOutput(step)] ?? "")
          .replaceAll("{in1}", current[0])
          .replaceAll("{in2}", current[1] ?? "")
          .replaceAll("{out1}", outs[0])
          .replaceAll("{out2}", outs[1])
          .replaceAll("{in}", current[0])
          .replaceAll("{out}", out)
          // Closes the quote around it, if any: a variable is not read inside single quotes.
          .replaceAll(/'[^']*'/g, (quoted) => quoted.replaceAll("{sample}", `'"$SAMPLE"'`))
          .replaceAll("{sample}", '"$SAMPLE"')
          .replaceAll("{shared}", perSample ? '"$RUN"/' : "")
          .replaceAll("{outdir}", `${prefix}_out`),
      ),
    );
    const written = tool?.outputFiles?.[stepOutput(step)];
    if (written) lines.push(`cp ${written} ${out}`);
    lines.push("");
    if (!isReportOnly(step)) {
      current = template.includes("{out1}") ? outs : [out];
      format = stepOutput(step);
    }
  });
  return lines.join("\n");
}

const shortText = (v: unknown): v is string => typeof v === "string" && v.length <= 100;

/**
 * Checks a pipeline that comes from outside (a request, the database). Returns null when it is malformed.
 * A tool that has left the catalog is kept: the builder shows it as incompatible.
 */
export function parsePipeline(value: unknown): Pipeline | null {
  if (!value || typeof value !== "object") return null;
  const { input, steps, paired } = value as Record<string, unknown>;
  if (!shortText(input) || !Array.isArray(steps) || steps.length > 200) return null;
  const clean: Step[] = [];
  for (const s of steps as Record<string, unknown>[]) {
    if (!s || !shortText(s.uid)) return null;
    if (s.kind === "tool" && shortText(s.toolId) && shortText(s.output)) {
      clean.push({ uid: s.uid, kind: "tool", toolId: s.toolId, output: s.output });
    } else if (s.kind === "converter" && shortText(s.converterId)) {
      clean.push({ uid: s.uid, kind: "converter", converterId: s.converterId, acceptedLoss: s.acceptedLoss === true });
    } else return null;
  }
  return { input, steps: clean, ...(paired === true && { paired }) };
}
