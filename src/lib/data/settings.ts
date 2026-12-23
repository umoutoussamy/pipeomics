import type { Setting } from "../types";

/** Settings that several tools share. Each tool says what a value becomes in its own command. */

export const LONG_READS: Setting = {
  id: "longReads",
  kind: "choice",
  label: "Long reads",
  help: "The sequencer and its chemistry decide how many errors the reads hold. The wrong choice can give an empty or a broken result.",
  shared: true,
  options: [
    { value: "nanopore-r9", label: "Nanopore, R9 flow cell (most runs before 2023)" },
    { value: "nanopore-r10", label: "Nanopore, R10.4 flow cell (recent runs)" },
    { value: "hifi", label: "PacBio HiFi" },
  ],
  default: "nanopore-r9",
};

export const STRAND: Setting = {
  id: "strand",
  kind: "choice",
  label: "RNA library",
  help: "A stranded library remembers which strand each RNA came from. If you do not know, ask the sequencing platform, or keep the first choice.",
  shared: true,
  options: [
    { value: "none", label: "Not stranded, or unknown" },
    { value: "forward", label: "Stranded, forward (read 1 follows the gene)" },
    { value: "reverse", label: "Stranded, reverse (read 1 is opposite to the gene, as with dUTP kits)" },
  ],
  default: "none",
};

const genomeSize = {
  id: "genomeSize",
  kind: "size" as const,
  label: "Genome size",
  help: "Roughly how many bases the genome holds: 4.6m for E. coli, 3.1g for a human.",
  default: "",
};

export const GENOME_SIZE: Setting = genomeSize;

/** For the tools that cannot start without it. */
export const REQUIRED_GENOME_SIZE: Setting = { ...genomeSize, required: true };

export const PLOIDY: Setting = {
  id: "ploidy",
  kind: "number",
  label: "Copies of the genome (ploidy)",
  help: "1 for bacteria and viruses, 2 for humans and most animals, 6 for bread wheat.",
  min: 1,
  max: 12,
  default: "2",
};

/** For the tools that only know one or two copies. */
export const PLOIDY_1_OR_2: Setting = {
  id: "ploidy",
  kind: "choice",
  label: PLOIDY.label,
  help: "1 for bacteria and viruses, 2 for humans and most animals. For more copies, use GATK or FreeBayes.",
  options: [
    { value: "1", label: "1" },
    { value: "2", label: "2" },
  ],
  default: "2",
};

export const CONTROL: Setting = {
  id: "control",
  kind: "control",
  label: "Compare with a control sample",
  help: "The control (input DNA, or a mock antibody) goes through the same steps as your sample. Regions that pile up in both are then left out.",
  default: "",
};
