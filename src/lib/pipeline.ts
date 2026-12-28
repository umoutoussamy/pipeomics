import { converters, getConverter, getFormat, getTool, impossibleReason, formatName } from "./catalog";
import { settingLabel, settingProblem, settingText, type SettingValues } from "./settings";
import type { Converter, Setting, Tool, ToolSetting } from "./types";

export type Step =
  | { uid: string; kind: "tool"; toolId: string; output: string; settings?: SettingValues }
  | { uid: string; kind: "converter"; converterId: string; acceptedLoss?: boolean };

export interface Pipeline {
  input: string;
  steps: Step[];
  /** The FASTQ input is paired-end reads, in two files. Single-cell reads always are. */
  paired?: boolean;
  /** Settings that describe the data, for all the steps that use them. */
  settings?: SettingValues;
}

export function isPaired(p: Pipeline): boolean {
  return p.input === "cell-reads" || (p.input === "fastq" && !!p.paired);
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

/** The format that a step receives: that of the last step that changed the data. */
function incomingFormat(p: Pipeline, step: Step): string {
  const before = p.steps.slice(0, p.steps.indexOf(step)).filter((s) => !isReportOnly(s));
  return before.length ? stepOutput(before[before.length - 1]) : p.input;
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
  const all = p.steps.flatMap((step) => stepSettings(p, step)).map((s) => s.setting);
  return all.filter((s, i) => s.shared && all.findIndex((o) => o.id === s.id) === i);
}

/** Where the value of a setting is kept: in the pipeline when it describes the data, otherwise in the step. */
export function settingValues(p: Pipeline, step: Step, setting: Setting): SettingValues | undefined {
  return setting.shared ? p.settings : step.kind === "tool" ? step.settings : undefined;
}

/** The settings that must be corrected before the pipeline can run. */
export function settingProblems(p: Pipeline): { step: string; label: string; problem: string }[] {
  return p.steps.flatMap((step) =>
    stepSettings(p, step).flatMap(({ setting }) => {
      const problem = settingProblem(setting, settingValues(p, step, setting)?.[setting.id]);
      return problem ? [{ step: stepName(step), label: setting.label, problem }] : [];
    }),
  );
}

/** The step that compares the sample with a control, or -1. */
function controlIndex(p: Pipeline): number {
  return p.steps.findIndex((step) =>
    stepSettings(p, step).some(({ setting }) => setting.kind === "control" && settingValues(p, step, setting)?.[setting.id] === "yes"),
  );
}

/** The script takes a control sample next to the sample. */
export function usesControl(p: Pipeline): boolean {
  return controlIndex(p) >= 0;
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
    const pairMissing = !twoFiles && step.kind === "tool" && !!getTool(step.toolId)?.pairsOnly;
    const direct: Link = pairMissing
      ? { status: "blocked", format: fmt, reason: `${stepName(step)} joins the two reads of a pair, so it needs two files. ${p.input === "fastq" ? "Set the input to paired reads, and put this step before the reads become one file." : "Start the pipeline from paired reads."}` }
      : oneFileOnly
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
    ready: p.steps.length > 0 && links.every((l) => l.status === "ok") && settingProblems(p).length === 0,
    lossySteps: p.steps.filter(isLossy),
  };
}

/** A tool step, using the tool's main (first) output by default. */
export function toolStep(toolId: string, output = getTool(toolId)?.outputs[0] ?? "", settings?: SettingValues): Step {
  return { uid: newUid(), kind: "tool", toolId, output, ...(settings && { settings }) };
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
  return p.steps.some((step) => stepOutput(step) === "tmt-table");
}

/** Every comparison of this pipeline puts the samples side by side, whatever their condition: a tree, a table of distances. */
function isUngrouped(p: Pipeline): boolean {
  const comparing = p.steps.filter(isComparison);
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

/** A shell script that runs the pipeline. */
export function toShellScript(p: Pipeline, name = "pipeline"): string {
  const paired = isPaired(p);
  const comparison = p.steps.findIndex(isComparison);
  const lines = ["#!/usr/bin/env bash", `# ${name}, generated by PipeOmics`, "# Check each command and adjust parameters before running it on real data.", "set -euo pipefail", ""];
  const control = controlIndex(p);
  if (comparison >= 0) {
    lines.push(...sampleSheetLines(p));
  } else if (control >= 0) {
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
  if (p.steps.some((step) => prepareLines(step).some((line) => /^(get|own)_database /.test(line)))) lines.push(DATABASE_FUNCTIONS);

  if (comparison >= 0) {
    const inputs = paired ? ["INPUT1", "INPUT2"] : ["INPUT"];
    table = `step${numbers[comparison]}_samples.tsv`;
    for (const step of p.steps.slice(0, comparison)) {
      const prepare = prepareLines(step);
      if (prepare.length) lines.push(`# Once for all samples: ${stepName(step)}`, ...prepare, "");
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
  let controlFile = '"$CONTROL"';
  if (control > 0) {
    const inputs = paired ? ["INPUT1", "INPUT2"] : ["INPUT"];
    for (const step of p.steps.slice(0, control)) {
      const prepare = prepareLines(step);
      if (prepare.length) lines.push(`# Once for the sample and its control: ${stepName(step)}`, ...prepare, "");
    }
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
  p.steps.forEach((step, i) => {
    const perSample = i < comparison || i < control;
    if (i === comparison) {
      const file = current[0].startsWith('"$') ? current[0] : `"$PWD/${current[0]}"`;
      lines.push(`printf '%s\\t%s\\t%s\\n' "$SAMPLE" "$CONDITION" ${file} >> "$RUN/${table}"`, 'cd "$RUN"', `done 3< <(tail -n +2 "$SAMPLES" | tr -d '\\r')`, "");
      current = [table];
    }
    if (i === control && control > 0) {
      lines.push('cd "$RUN"', "done", "SAMPLE=$NAME", "");
      const untouched = current[0].startsWith('"$'); // only reports so far: the data is still the user's file
      controlFile = untouched ? '"$CONTROL"' : `control/${current[0]}`;
      current = [untouched ? '"$SAMPLE_INPUT"' : `sample/${current[0]}`];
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
  const { input, steps, paired, settings } = value as Record<string, unknown>;
  if (!shortText(input) || !Array.isArray(steps) || steps.length > 200) return null;
  const clean: Step[] = [];
  for (const s of steps as Record<string, unknown>[]) {
    if (!s || !shortText(s.uid)) return null;
    if (s.kind === "tool" && shortText(s.toolId) && shortText(s.output)) {
      clean.push({ uid: s.uid, kind: "tool", toolId: s.toolId, output: s.output, ...cleanSettings(s.settings) });
    } else if (s.kind === "converter" && shortText(s.converterId)) {
      clean.push({ uid: s.uid, kind: "converter", converterId: s.converterId, acceptedLoss: s.acceptedLoss === true });
    } else return null;
  }
  return { input, steps: clean, ...(paired === true && { paired }), ...cleanSettings(settings) };
}
