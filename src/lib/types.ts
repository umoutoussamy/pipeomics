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
  /** Shell template. {in} = main input, {out} = main output, {ref}/{annot} = extra inputs. */
  command: string;
  /**
   * Command for paired-end reads. {in1}/{in2} = the two read files, {out1}/{out2} = the two files it writes.
   * With {in} instead of {in1}/{in2}, it applies to a single file made from paired reads (a BAM).
   */
  pairedCommand?: string;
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

export interface PipelineTemplate {
  id: string;
  name: string;
  dataType: DataType;
  summary: string;
  input: string;
  steps: string[];
}
