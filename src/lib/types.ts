export type DataType = "DNA" | "RNA" | "Proteins" | "Metagenomics" | "Structure";

export const DATA_TYPES: DataType[] = ["DNA", "RNA", "Proteins", "Metagenomics", "Structure"];

export interface Format {
  id: string;
  name: string;
  fullName: string;
  extensions: string[];
  binary: boolean;
  summary: string;
  description: string;
  /** Short illustrative example of the file content (text formats only). */
  example?: string;
  specUrl?: string;
}

export interface ToolInput {
  /** Format ids accepted for this input. */
  formats: string[];
  label: string;
}

interface SettingBase {
  id: string;
  label: string;
  help: string;
  /** What the command uses when the user changes nothing. Empty: the option is left out. */
  default: string;
  /** It describes the data, not the step: asked once, for all the steps of the pipeline that use it. */
  shared?: boolean;
}

export type Setting = SettingBase &
  (
    | { kind: "choice"; options: { value: string; label: string }[] }
    | { kind: "number"; min: number; max: number; decimals?: boolean }
    /** A short text that must match the pattern. The pattern must refuse quotes, spaces and line breaks. */
    | { kind: "text"; pattern: string; format: string; required?: boolean }
    /** A number of bases, with an optional k, m or g. */
    | { kind: "size"; required?: boolean }
    /** Whether a control sample goes through the same steps as the sample. */
    | { kind: "control" }
  );

export interface ToolSetting {
  setting: Setting;
  /** What {set.<id>} becomes in the command: a text for each choice, or one text where {value} is the value and {fraction} is the value divided by 100. */
  text: string | Record<string, string>;
  /** The setting only matters when the step passes on one of these formats. */
  outputs?: string[];
}

/**
 * What a table lists. Genes and proteins come with their change and their adjusted p-value.
 * Bins are the genomes rebuilt from a metagenome: the table says to which bin each contig goes.
 */
export type ListKind = "genes" | "proteins" | "bins";

export interface Tool {
  id: string;
  name: string;
  dataTypes: DataType[];
  category: string;
  summary: string;
  description: string;
  /** Main (piped) input: the formats that can come from the previous step. */
  inputs: string[];
  /** Formats the tool writes. The first one is the default main output. */
  outputs: string[];
  /**
   * The tool only reads its input and writes reports about it (FastQC, QUAST, MultiQC).
   * In a pipeline, the data it read continues unchanged to the next step.
   */
  reportOnly?: boolean;
  /** Side inputs that the user provides (reference genome, annotation…). */
  extraInputs?: ToolInput[];
  install: {
    conda?: string;
    docker?: string;
    source?: string;
  };
  /**
   * Shell template. {in} = main input, {out} = main output, {ref}/{annot} = extra inputs, {sample} = sample name,
   * {threads} = number of cores to use.
   * {logs} = the folders that hold the reports of the earlier steps.
   * {shared} goes before a file or folder that all samples share, such as an index.
   */
  command: string;
  /** Input format → command to use instead of `command` for data in that format. */
  commandFrom?: Record<string, string>;
  /** Output format → what {format} stands for in the command: the options that make the tool write that format. */
  formatOptions?: Record<string, string>;
  /** What to run once before the command, even for many samples: an index, a database. {refbase} = {ref} without its extension. */
  prepare?: string;
  /** Compares several samples: {in} is then a table with the columns sample, condition and file. */
  comparesSamples?: boolean;
  /** With comparesSamples: the tool puts the samples side by side and has no use for their conditions. */
  ungrouped?: boolean;
  /** The tool tests genes or proteins between two conditions, or sorts contigs into bins: its TSV can be joined with that of another tool. */
  lists?: ListKind;
  /** The {annot} of this tool is the reads aligned to its contigs. When the pipeline starts from the reads, the script makes that file itself. */
  readsOnContigs?: boolean;
  /** What the user can set for this tool, used as {set.<id>} in the commands. {control} = the file of the control sample. */
  settings?: ToolSetting[];
  /** Script that the command calls, written by the exported pipeline. */
  script?: { name: string; code: string };
  /**
   * Command for paired-end reads. {in1}/{in2} = the two read files, {out1}/{out2} = the two files it writes.
   * With {in} instead of {in1}/{in2}, it applies to a single file made from paired reads (a BAM).
   */
  pairedCommand?: string;
  /** The tool only takes paired-end reads: a single file of reads has nothing to join. */
  pairsOnly?: boolean;
  /** Format id → file the command writes under a name of its own. The script copies it to {out}. */
  outputFiles?: Record<string, string>;
  license: string;
  language: string;
  homepage: string;
  citation?: string;
  version?: string;
  popularity: number;
}

export interface Converter {
  id: string;
  from: string;
  to: string;
  tool: string;
  command: string;
  /** What is lost in this conversion. Absent means lossless. */
  loss?: string;
  /** Requirement or caveat that is not a loss of information. */
  note?: string;
}

/** A format change that no converter can do, with the reason why. */
export interface Impossible {
  from: string;
  to: string;
  reason: string;
}

/** Tools that follow each other, by id. They may end in branches, which all start from the data of the last one. */
export interface TemplateLine {
  /** Can be empty at the top: the branches then start from the data of the user. */
  steps: string[];
  /** Output of a step of this line, by tool id, where it is not the tool's main one. */
  outputs?: Record<string, string>;
  /** Settings of a step of this line, by tool id, where they are not the usual ones. */
  settings?: Record<string, Record<string, string>>;
  /** Two to six. A branch can split once more. */
  branches?: TemplateBranch[];
  /** All the branches come together again, with the usual rule. */
  join?: boolean;
}

export interface TemplateBranch extends TemplateLine {
  /** What the branch is for, in a few words. */
  name?: string;
}

export interface PipelineTemplate extends TemplateLine {
  id: string;
  name: string;
  dataType: DataType;
  summary: string;
  input: string;
  /** What came out when the whole script was run on data with a known answer. */
  tested?: string;
  /** The publications that describe this kind of analysis. */
  basedOn?: { title: string; doi: string }[];
}
