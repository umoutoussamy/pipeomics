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

/** Each tool judges the quality its own way, so each gives its own help. */
export const minQuality = (value: string, help: string): Setting => ({
  id: "minQuality",
  kind: "number",
  label: "Minimum quality",
  help: `${help} 10 means one error in 10 bases, 20 one in 100, 30 one in 1,000.`,
  min: 0,
  max: 60,
  default: value,
});

export const minLength = (value: string): Setting => ({
  id: "minLength",
  kind: "number",
  label: "Minimum length",
  help: "Reads that are shorter, once cut, are left out. In bases.",
  min: 1,
  max: 1000000,
  default: value,
});

export const ADAPTER: Setting = {
  id: "adapter",
  kind: "text",
  label: "Adapter",
  help: "The sequence to cut off the end of the reads. The default suits Illumina TruSeq kits; Nextera kits use CTGTCTCTTATACACATCT.",
  pattern: "[ACGTNacgtn]{3,80}",
  format: "3 to 80 letters among A, C, G, T and N, such as CTGTCTCTTATACACATCT",
  required: true,
  default: "AGATCGGAAGAGC",
};

export const VARIANT_QUALITY: Setting = {
  id: "variantQuality",
  kind: "number",
  label: "Minimum variant quality",
  help: "Variants with a lower score are left out. 20 means one chance in 100 that the variant is wrong, 30 one in 1,000.",
  min: 0,
  max: 10000,
  default: "20",
};

export const VARIANT_FREQUENCY: Setting = {
  id: "variantFrequency",
  kind: "number",
  label: "Minimum share of the reads (%)",
  help: "A variant must be carried by at least this share of the reads. Lower it to look for rare variants, at the price of more errors.",
  min: 0.1,
  max: 100,
  decimals: true,
  default: "5",
};

export const MAX_P: Setting = {
  id: "maxP",
  kind: "number",
  label: "Adjusted p-value under",
  help: "With 0.05, about 5 % of the genes that pass are expected to be false. Lower it to be stricter.",
  min: 0.000001,
  max: 1,
  decimals: true,
  default: "0.05",
};

export const minFold = (value: string, help: string): Setting => ({
  id: "minFold",
  kind: "number",
  label: "Smallest change (fold)",
  help: `2 keeps the genes that at least double or halve. ${help}`.trim(),
  min: 1,
  max: 1000,
  decimals: true,
  default: value,
});

export const REGION: Setting = {
  id: "region",
  kind: "text",
  label: "Region to show",
  help: "The name of the sequence, as in the reference file, then the first and last positions. Keep it under a few hundred bases.",
  pattern: "[A-Za-z0-9_.|-]{1,60}:[0-9]{1,10}-[0-9]{1,10}",
  format: "a region, such as chr1:1200-1260",
  required: true,
  default: "",
};

/** Each organism has its own package of gene names and functions. */
export const ORGANISM: Setting = {
  id: "organism",
  kind: "choice",
  label: "Organism",
  help: "The species of the genes. Their names can be symbols, Ensembl or Entrez identifiers, or the systematic names of yeast.",
  shared: true,
  options: [
    { value: "human", label: "Human" },
    { value: "mouse", label: "Mouse" },
    { value: "yeast", label: "Yeast (Saccharomyces cerevisiae)" },
  ],
  default: "human",
};

export const GO_BRANCH: Setting = {
  id: "goBranch",
  kind: "choice",
  label: "Part of the Gene Ontology",
  help: "What the genes take part in, what each protein does, or where in the cell it works.",
  options: [
    { value: "BP", label: "Biological process" },
    { value: "MF", label: "Molecular function" },
    { value: "CC", label: "Cellular component" },
  ],
  default: "BP",
};

export const WINDOW: Setting = {
  id: "window",
  kind: "size",
  label: "Window size",
  help: "The depth is averaged over windows of this many bases. Take 10k for a small genome or many reads, 100k for a human genome read a few times.",
  required: true,
  default: "10k",
};

export const READ_LENGTH: Setting = {
  id: "readLength",
  kind: "number",
  label: "Read length",
  help: "The length of your reads, in bases. Bracken uses it to share the reads that stop at a genus between its species.",
  min: 30,
  max: 1000,
  default: "150",
};

export const CELL_CHEMISTRY: Setting = {
  id: "cellChemistry",
  kind: "choice",
  label: "10x Genomics kit",
  help: "The kit decides where the barcode and the UMI are in read 1: 28 bases for v3, 26 for v2. The wrong choice finds almost no cell.",
  shared: true,
  options: [
    { value: "10xv3", label: "Single Cell 3' v3 or v3.1 (2018 to 2023)" },
    { value: "10xv2", label: "Single Cell 3' v2 (2016 to 2018)" },
  ],
  default: "10xv3",
};

export const MIN_GENES: Setting = {
  id: "minGenes",
  kind: "number",
  label: "Genes per cell, at least",
  help: "A droplet with very few genes held no whole cell. 200 suits most tissues; raise it when the cells are large.",
  min: 0,
  max: 10000,
  default: "200",
};

export const MAX_MITO: Setting = {
  id: "maxMito",
  kind: "number",
  label: "Mitochondrial share, at most (%)",
  help: "A dying cell loses its RNA but keeps that of its mitochondria. Heart, muscle and liver cells naturally hold more: raise the limit for them.",
  min: 0,
  max: 100,
  default: "20",
};

export const RESOLUTION: Setting = {
  id: "resolution",
  kind: "number",
  label: "Fineness of the groups",
  help: "Higher gives more, smaller groups. Start at 0.5, and raise it if two known types of cells share a group.",
  min: 0.05,
  max: 5,
  decimals: true,
  default: "0.5",
};
/** Seurat counts the links between cells its own way: its groups are coarser than those of Scanpy at the same value. */
export const SEURAT_RESOLUTION: Setting = {
  id: "seuratResolution",
  kind: "number",
  label: "Fineness of the groups",
  help: "Higher gives more, smaller groups. 0.8 is the default of Seurat; raise it if two known types of cells share a group.",
  min: 0.05,
  max: 5,
  decimals: true,
  default: "0.8",
};

export const PRECURSOR_TOLERANCE: Setting = {
  id: "precursorTolerance",
  kind: "number",
  label: "Tolerance on the peptide (ppm)",
  help: "How far the measured mass of a peptide may be from the expected one. 10 suits an Orbitrap, 20 a time-of-flight instrument.",
  min: 1,
  max: 100,
  decimals: true,
  default: "10",
};
export const FRAGMENT_TOLERANCE: Setting = {
  id: "fragmentTolerance",
  kind: "number",
  label: "Tolerance on its fragments (ppm)",
  help: "20 suits fragments measured in an Orbitrap or a time-of-flight instrument. Fragments measured in an ion trap need about 500.",
  min: 1,
  max: 1000,
  decimals: true,
  default: "20",
};
export const MISSED_CLEAVAGES: Setting = {
  id: "missedCleavages",
  kind: "number",
  label: "Missed cuts of the enzyme, at most",
  help: "The enzyme, such as trypsin, sometimes skips a place where it should cut. Each one allowed makes the search longer.",
  min: 0,
  max: 4,
  default: "2",
};
/** Every peptide is predicted one by one: a second missed cleavage would make the search much longer. */
export const MISSED_CLEAVAGES_PREDICTED: Setting = { ...MISSED_CLEAVAGES, default: "1" };
export const FRAGMENTATION: Setting = {
  id: "fragmentation",
  kind: "choice",
  label: "How the peptides were broken",
  help: "The predictions exist for each way of breaking peptides. Your instrument's report gives it; most Orbitrap runs use HCD.",
  options: [
    { value: "HCD", label: "HCD (most Orbitrap runs)" },
    { value: "CID", label: "CID in an ion trap" },
    { value: "TTOF5600", label: "SCIEX TripleTOF" },
    { value: "timsTOF", label: "Bruker timsTOF" },
  ],
  default: "HCD",
};
export const QUANT_TOLERANCE: Setting = {
  id: "quantTolerance",
  kind: "number",
  label: "Tolerance when measuring (ppm)",
  help: "How far the signal of a peptide may be from its expected mass. 10 suits an Orbitrap, 20 a time-of-flight instrument.",
  min: 1,
  max: 100,
  decimals: true,
  default: "10",
};
export const MASS_SPECTROMETER: Setting = {
  id: "massSpectrometer",
  kind: "choice",
  label: "Mass spectrometer",
  help: "The spectra are predicted for one family of instruments. Each breaks the peptides in its own way.",
  options: [
    { value: "QE", label: "Orbitrap" },
    { value: "timsTOF", label: "Bruker timsTOF" },
    { value: "SciexTOF", label: "SCIEX TripleTOF or ZenoTOF" },
  ],
  default: "QE",
};
export const METHIONINE: Setting = {
  id: "methionine",
  kind: "choice",
  label: "Peptides with methionine",
  help: "Methionine oxidises while samples wait. If one condition waited longer, leave these peptides out: otherwise their proteins seem to change.",
  options: [
    { value: "keep", label: "Keep them" },
    { value: "leave", label: "Leave them out" },
  ],
  default: "keep",
};
export const ENZYME: Setting = {
  id: "enzyme",
  kind: "choice",
  label: "Enzyme that cut the proteins",
  help: "The wrong choice finds almost no peptide. Most laboratories use trypsin, alone or with Lys-C: choose trypsin for both.",
  options: [
    { value: "trypsin", label: "Trypsin (cuts after K and R)" },
    { value: "lysc", label: "Lys-C alone (cuts after K)" },
  ],
  default: "trypsin",
};
export const PHOSPHORYLATION: Setting = {
  id: "phosphorylation",
  kind: "choice",
  label: "Phosphorylation",
  help: "Look for phosphates only when the samples were enriched for them: the search takes longer, and finds fewer of the other peptides.",
  options: [
    { value: "none", label: "Do not look for it" },
    { value: "phospho", label: "Look for it, up to two per peptide" },
  ],
  default: "none",
};
export const TMT_KIT: Setting = {
  id: "tmtKit",
  kind: "choice",
  label: "TMT kit",
  help: "The number of samples that can be mixed in one run. Count all the channels of the kit, even those left empty.",
  options: [
    { value: "Tmt6", label: "TMT 6-plex" },
    { value: "Tmt10", label: "TMT 10-plex" },
    { value: "Tmt11", label: "TMT 11-plex" },
    { value: "Tmt16", label: "TMTpro 16-plex" },
    { value: "Tmt18", label: "TMTpro 18-plex" },
  ],
  default: "Tmt10",
};
export const ASCORE: Setting = {
  id: "ascore",
  kind: "number",
  label: "Lowest score of the position (AScore)",
  help: "How sure the place of each phosphate must be. The method gives 13 for 5 chances in 100 to be wrong, and 19 for 1 in 100.",
  min: 0,
  max: 200,
  default: "19",
};
/** The two species whose kinases PhosR knows well. */
export const KINASE_ORGANISM: Setting = {
  id: "kinaseOrganism",
  kind: "choice",
  label: "Organism",
  help: "The species whose kinases and sites are known. For rat samples, choose mouse: most sites sit at the same place.",
  options: [
    { value: "human", label: "Human" },
    { value: "mouse", label: "Mouse, or rat" },
  ],
  default: "human",
};

export const KMER: Setting = {
  id: "kmer",
  kind: "number",
  label: "Word length (k)",
  help: "The number of bases in each k-mer. 21 suits most genomes. An odd number is best.",
  min: 11,
  max: 63,
  default: "21",
};

export const MIN_BLOCK: Setting = {
  id: "minBlock",
  kind: "number",
  label: "Smallest block",
  help: "Shared stretches shorter than this many bases are left out.",
  min: 500,
  max: 100000,
  default: "5000",
};

export const OUTGROUP: Setting = {
  id: "outgroup",
  kind: "text",
  label: "Outgroup",
  help: "The name of the sequence that split off first, exactly as in the tree. For several sequences, put a comma between them.",
  pattern: "[A-Za-z0-9_.|,-]{1,200}",
  format: "a name of the tree, such as Zebrafish",
  required: true,
  default: "",
};

export const TRNA_ORGANISM: Setting = {
  id: "trnaOrganism",
  kind: "choice",
  label: "Kind of organism",
  help: "Transfer RNA genes differ between the three branches of life, so each has its own models.",
  options: [
    { value: "bacteria", label: "Bacteria" },
    { value: "archaea", label: "Archaea" },
    { value: "eukaryote", label: "Eukaryote (animal, plant, fungus)" },
  ],
  default: "bacteria",
};

export const GENETIC_CODE: Setting = {
  id: "geneticCode",
  kind: "choice",
  label: "Genetic code",
  help: "Most genes use the standard code. Mitochondria have their own.",
  options: [
    { value: "0", label: "Standard" },
    { value: "11", label: "Bacteria, archaea and plastids" },
    { value: "2", label: "Mitochondria of vertebrates" },
    { value: "5", label: "Mitochondria of invertebrates" },
    { value: "4", label: "Mitochondria of moulds, and Mycoplasma" },
  ],
  default: "0",
};

export const AUGUSTUS_SPECIES: Setting = {
  id: "augustusSpecies",
  kind: "choice",
  label: "Closest trained species",
  help: "AUGUSTUS knows the genes of these species. Take the closest to yours.",
  options: [
    { value: "human", label: "Human (mammals)" },
    { value: "chicken", label: "Chicken (birds)" },
    { value: "zebrafish", label: "Zebrafish (fish)" },
    { value: "fly", label: "Fruit fly (insects)" },
    { value: "caenorhabditis", label: "C. elegans (worms)" },
    { value: "arabidopsis", label: "Arabidopsis (broad-leaved plants)" },
    { value: "maize", label: "Maize (cereals)" },
    { value: "saccharomyces_cerevisiae_S288C", label: "Baker's yeast" },
    { value: "aspergillus_nidulans", label: "Aspergillus (moulds)" },
    { value: "neurospora_crassa", label: "Neurospora (moulds)" },
  ],
  default: "human",
};

export const COVERAGE: Setting = {
  id: "coverage",
  kind: "number",
  label: "Coverage",
  help: "How many times each base of the genome is read, on average.",
  min: 1,
  max: 500,
  default: "30",
};

export const LONG_READ_MODEL: Setting = {
  id: "longReadModel",
  kind: "choice",
  label: "Sequencer to imitate",
  help: "Each sequencer makes its own errors.",
  options: [
    { value: "r103", label: "Nanopore R10.3 (95% of correct bases)" },
    { value: "r94", label: "Nanopore R9.4 (90%)" },
    { value: "p6c4", label: "PacBio RS II, P6-C4 (85%)" },
  ],
  default: "r103",
};

export const BIN: Setting = {
  id: "bin",
  kind: "number",
  label: "Bin size",
  help: "The reads are counted in bins of this many bases. About 100 suits a coverage of 30 or more, 500 a coverage of 10 and 1,000 less. Larger bins miss short variants.",
  min: 50,
  max: 100000,
  default: "500",
};

export const MIN_CONTIG: Setting = {
  id: "minContig",
  kind: "number",
  label: "Smallest contig",
  help: "Contigs shorter than this many bases are left out of the sorting: they are too short to judge.",
  min: 500,
  max: 100000,
  default: "2000",
};

/** The average length of the sequenced fragments. */
export const FRAGMENT_LENGTH: Setting = {
  id: "fragment",
  kind: "number",
  label: "Fragment length",
  help: "The average length of the pieces of DNA that were sequenced, ends included. Read it from the library preparation, or from a quality report.",
  min: 50,
  max: 2000,
  default: "250",
};

/** The kind of annotation line a peak is attached to. */
export const FEATURE: Setting = {
  id: "feature",
  kind: "text",
  label: "Feature",
  help: "The kind of line of the annotation that a peak is attached to, such as gene, transcript or exon. It must appear in the third column of your annotation file.",
  pattern: "[A-Za-z_]{2,30}",
  format: "a word, such as gene",
  default: "gene",
};

/** How far a peak may sit from its feature. */
export const DISTANCE: Setting = {
  id: "distance",
  kind: "number",
  label: "Largest distance",
  help: "How far, in bases, the centre of a peak may sit from the feature and still be attached to it.",
  min: 100,
  max: 1000000,
  default: "10000",
};

export const MOTIF_WIDTH: Setting = {
  id: "motifWidth",
  kind: "number",
  label: "Longest motif",
  help: "The longest pattern to look for, in bases. 12 to 15 suits the binding site of a transcription factor.",
  min: 6,
  max: 50,
  default: "15",
};

export const INFLATION: Setting = {
  id: "inflation",
  kind: "number",
  label: "Inflation",
  help: "How finely the network is cut. 1.4 gives large groups, 2 is the usual starting point, 5 gives small tight ones.",
  min: 1.2,
  max: 5,
  decimals: true,
  default: "2",
};

export const PATTERN: Setting = {
  id: "pattern",
  kind: "text",
  label: "Pattern",
  help: "The pattern to look for, in PROSITE form: [AG]-x(4)-G-K-[ST] means A or G, any four residues, then G, K and S or T.",
  pattern: "[A-Za-z0-9\\[\\]{}()<>,.x-]{3,120}",
  format: "a PROSITE pattern, such as [AG]-x(4)-G-K-[ST]",
  required: true,
  default: "[AG]-x(4)-G-K-[ST]",
};

export const ASSEMBLY_KMER: Setting = {
  id: "assemblyKmer",
  kind: "number",
  label: "Word length (k)",
  help: "The length of the words the assembler joins. With reads of 150 bases, 55 gives much longer contigs than a short word; lower it to 31 or 41 for shorter reads or low coverage.",
  min: 21,
  max: 63,
  default: "55",
};

export const POPULATIONS: Setting = {
  id: "populations",
  kind: "number",
  label: "Ancestral populations (K)",
  help: "How many populations the individuals are split into. Try several values and keep the one with the lowest cross-validation error.",
  min: 2,
  max: 12,
  default: "3",
};

export const MITO_CODE: Setting = {
  id: "mitoCode",
  kind: "choice",
  label: "Mitochondrial genetic code",
  help: "Mitochondria read some codons differently, and not the same way in every branch of the tree.",
  options: [
    { value: "2", label: "Vertebrates" },
    { value: "5", label: "Invertebrates" },
    { value: "4", label: "Moulds, protozoa and coelenterates" },
    { value: "9", label: "Echinoderms and flatworms" },
    { value: "13", label: "Ascidians" },
    { value: "14", label: "Alternative flatworms" },
  ],
  default: "2",
};

export const AMPLICON: Setting = {
  id: "amplicon",
  kind: "text",
  label: "Amplicon sequence",
  help: "The sequence of the region you amplified, as you expect it to be before editing.",
  pattern: "[ACGTNacgtn]{20,2000}",
  format: "DNA, between 20 and 2,000 bases",
  required: true,
  default: "",
};

export const POPULATION_TYPE: Setting = {
  id: "populationType",
  kind: "choice",
  label: "Type of cross",
  help: "How the individuals were bred. RIL6 means recombinant inbred lines after six generations of selfing; DH means doubled haploids; BC1 means a first backcross.",
  options: [
    { value: "RIL6", label: "Recombinant inbred lines (RIL6)" },
    { value: "RIL2", label: "Recombinant inbred lines (RIL2)" },
    { value: "DH", label: "Doubled haploids" },
    { value: "BC1", label: "First backcross" },
  ],
  default: "RIL6",
};

export const MCMC_GENERATIONS: Setting = {
  id: "mcmcGenerations",
  kind: "number",
  label: "Generations of the chain",
  help: "How many steps the Markov chain takes. More steps cost time but settle the tree; raise it until two runs agree.",
  min: 1000,
  max: 500000,
  default: "20000",
};

export const MOTIF_P_VALUE: Setting = {
  id: "motifPValue",
  kind: "choice",
  label: "Matches expected by chance",
  help: "How often a match this good would appear by chance at any one position. Lower it to report fewer, better matches.",
  options: [
    { value: "0.0001", label: "1 in 10,000 positions" },
    { value: "0.00001", label: "1 in 100,000 positions" },
    { value: "0.000001", label: "1 in 1,000,000 positions" },
  ],
  default: "0.00001",
};

export const MIN_CLUSTER_HEIGHT: Setting = {
  id: "minClusterHeight",
  kind: "number",
  label: "Reads to call a cluster",
  help: "The smallest pile of reads reported as a cluster. Raise it on a deep library so that scattered reads are left out.",
  min: 2,
  max: 1000,
  default: "10",
};

export const MAX_INDEX_MISMATCH: Setting = {
  id: "maxIndexMismatch",
  kind: "number",
  label: "Mismatches allowed in the index",
  help: "How many bases of an index may differ before a read is set aside. Keep it below the distance between two of your indices.",
  min: 0,
  max: 3,
  default: "2",
};

export const SAMPLE_SEX: Setting = {
  id: "sampleSex",
  kind: "choice",
  label: "Sex of the sample",
  help: "Only changes how the sex chromosomes are read: one copy or two.",
  options: [
    { value: "female", label: "Female" },
    { value: "male", label: "Male" },
  ],
  default: "female",
};

export const MUTATION_RATE: Setting = {
  id: "mutationRate",
  kind: "number",
  label: "Mutations per billion bases per generation",
  help: "12.5 is the usual figure for humans. It sets the scale of the whole curve, so a wrong value shifts every date.",
  min: 0.1,
  max: 100,
  decimals: true,
  default: "12.5",
};

export const BIN_PREFERENCE: Setting = {
  id: "binPreference",
  kind: "number",
  label: "Lumping",
  help: "How strongly contigs are grouped. Raise it when one genome comes out in several bins, lower it when two organisms end up in one. BinSanity itself starts at 3.",
  min: 1,
  max: 100000,
  default: "1000",
};

export const LONG_READ_PLATFORM: Setting = {
  id: "longReadPlatform",
  kind: "choice",
  label: "Long reads come from",
  help: "The two platforms make different errors, so they are read differently.",
  options: [
    { value: "p", label: "PacBio" },
    { value: "n", label: "Nanopore" },
  ],
  default: "n",
};

export const MMVEC_EPOCHS: Setting = {
  id: "mmvecEpochs",
  kind: "number",
  label: "Rounds of training",
  help: "More rounds fit the samples more closely, and take longer. Raise it until the ranking stops changing.",
  min: 10,
  max: 5000,
  default: "200",
};

export const HIC_CUT_SITE: Setting = {
  id: "hicCutSite",
  kind: "choice",
  label: "Enzyme of the Hi-C experiment",
  help: "The enzyme that cut the DNA before the ends were joined. Contigs are compared by how many of its sites they hold.",
  options: [
    { value: "GATC", label: "DpnII, MboI or Sau3AI (GATC)" },
    { value: "AAGCTT", label: "HindIII (AAGCTT)" },
    { value: "GATC,GANTC", label: "Arima kit (GATC and GANTC)" },
  ],
  default: "GATC",
};

export const STRAIN_COUNT: Setting = {
  id: "strainCount",
  kind: "number",
  label: "Most strains to look for",
  help: "The largest number of strains the infection may hold. Give one more than you expect: the spare ones come out near zero.",
  min: 1,
  max: 10,
  default: "5",
};

export const FULL_ADAPTER: Setting = {
  id: "fullAdapter",
  kind: "text",
  label: "Whole adapter",
  help: "The adapter as it is read after a short insert, as far as the longest read can go. Reads that go beyond its end are left out. The default is the Illumina TruSeq adapter, with N for the six bases of the index.",
  pattern: "[ACGTNacgtn]{10,120}",
  format: "10 to 120 letters among A, C, G, T and N",
  required: true,
  default: "AGATCGGAAGAGCACACGTCTGAACTCCAGTCACNNNNNNATCTCGTATGCCGTCTTCTGCTTG",
};

export const CORE_SHARE: Setting = {
  id: "coreShare",
  kind: "number",
  label: "Share of the genomes that must hold a gene",
  help: "In per cent. A gene found in fewer genomes is left out of the profile.",
  min: 50,
  max: 100,
  default: "95",
};

export const ANALYSED_REGION: Setting = {
  id: "analysedRegion",
  kind: "text",
  label: "Region to analyse",
  help: "The name of the sequence, as in the file, then the first and last positions.",
  pattern: "[A-Za-z0-9_.|-]{1,60}:[0-9]{1,10}-[0-9]{1,10}",
  format: "a region, such as chr2:136000000-137000000",
  required: true,
  default: "",
};

export const BASE_MODIFICATION: Setting = {
  id: "baseModification",
  kind: "choice",
  label: "Modification",
  help: "It must be one that the basecaller looked for.",
  options: [
    { value: "m", label: "5mC, methylated cytosine" },
    { value: "h", label: "5hmC, hydroxymethylated cytosine" },
  ],
  default: "m",
};

export const SAMPLING_PROBABILITY: Setting = {
  id: "samplingProbability",
  kind: "number",
  label: "Share of the cases that were sequenced",
  help: "Between 0 and 1. One of the parameters has to be fixed, and this one is the easiest to know.",
  min: 0.01,
  max: 1,
  decimals: true,
  default: "0.5",
};

export const SUBMITTED_SPECIES: Setting = {
  id: "submittedSpecies",
  kind: "text",
  label: "Species",
  help: "The scientific name of the organism, as the taxonomy of the ENA writes it.",
  pattern: "[A-Za-z][A-Za-z0-9 .'()/-]{2,80}",
  format: "a species name, such as Escherichia coli",
  required: true,
  default: "",
};

export const SUBMITTED_STRAIN: Setting = {
  id: "submittedStrain",
  kind: "text",
  label: "Strain or isolate",
  help: "The ENA asks for it for every bacterium. Write the name used in the publication.",
  pattern: "[A-Za-z0-9][A-Za-z0-9 ._:'()/-]{0,60}",
  format: "a strain, such as K-12",
  required: true,
  default: "",
};

export const TAXONOMIC_DIVISION: Setting = {
  id: "taxonomicDivision",
  kind: "choice",
  label: "Division of the database",
  help: "The group the organism belongs to, which the ENA uses to file the entry.",
  options: [
    { value: "PRO", label: "Prokaryotes" },
    { value: "FUN", label: "Fungi" },
    { value: "PLN", label: "Plants" },
    { value: "INV", label: "Invertebrates" },
    { value: "VRT", label: "Other vertebrates" },
    { value: "MAM", label: "Other mammals" },
    { value: "HUM", label: "Human" },
    { value: "ROD", label: "Rodents" },
    { value: "VRL", label: "Viruses" },
    { value: "PHG", label: "Phages" },
    { value: "ENV", label: "Environmental samples" },
  ],
  default: "PRO",
};

export const SUBMISSION_PROJECT: Setting = {
  id: "submissionProject",
  kind: "text",
  label: "Project of the submission",
  help: "The number the ENA gives a study when it is registered, before the data are sent.",
  pattern: "PRJ[A-Z]{2}[0-9]{4,10}",
  format: "a project, such as PRJEB12345",
  required: true,
  default: "",
};

export const NUMBERING_SCHEME: Setting = {
  id: "numberingScheme",
  kind: "choice",
  label: "Numbering scheme",
  help: "Each scheme numbers the positions of an antibody its own way. IMGT is the one the AIRR format expects.",
  options: [
    { value: "imgt", label: "IMGT" },
    { value: "chothia", label: "Chothia" },
    { value: "kabat", label: "Kabat" },
    { value: "martin", label: "Martin (enhanced Chothia)" },
    { value: "aho", label: "Aho" },
  ],
  default: "imgt",
};

export const NASCENT_ASSAY: Setting = {
  id: "nascentAssay",
  kind: "choice",
  label: "Assay the reads come from",
  help: "PINTS reads the end of the read that marks the start of the transcript, and that end depends on the protocol.",
  options: [
    { value: "PROcap", label: "PRO-cap" },
    { value: "GROcap", label: "GRO-cap" },
    { value: "CoPRO", label: "CoPRO" },
    { value: "PROseq", label: "PRO-seq" },
    { value: "GROseq", label: "GRO-seq" },
    { value: "CAGE", label: "CAGE" },
    { value: "NETCAGE", label: "NET-CAGE" },
    { value: "RAMPAGE", label: "RAMPAGE" },
    { value: "csRNAseq", label: "csRNA-seq" },
    { value: "STRIPEseq", label: "STRIPE-seq" },
  ],
  default: "PROcap",
};

export const MAX_CLUSTERS: Setting = {
  id: "maxClusters",
  kind: "number",
  label: "Largest number of groups to try",
  help: "The program tries every number up to this one and keeps the one that fits best. A large value only costs time.",
  min: 3,
  max: 25,
  default: "10",
};

export const NORMALISATION: Setting = {
  id: "normalisation",
  kind: "choice",
  label: "Normalisation before the test",
  help: "Use none when the quantities were already normalised upstream, which is the usual case in a pipeline.",
  options: [
    { value: "none", label: "None" },
    { value: "median", label: "Median" },
    { value: "mean", label: "Mean" },
    { value: "quantile", label: "Quantile" },
    { value: "cyclicloess", label: "Cyclic loess" },
  ],
  default: "none",
};

export const TRAINING_ROUNDS: Setting = {
  id: "trainingRounds",
  kind: "number",
  label: "Rounds of learning",
  help: "How many times the model reads the reference spectra. More rounds give sharper scores and take longer.",
  min: 10,
  max: 500,
  default: "150",
};

export const SEED_COMPOUNDS: Setting = {
  id: "seedCompounds",
  kind: "text",
  label: "Metabolites available at the start",
  help: "The compounds the organism takes from its medium, written exactly as in the network, separated by commas.",
  pattern: "[A-Za-z0-9_][A-Za-z0-9_,;\\s.()\\[\\]-]{0,400}",
  format: "identifiers of the network, such as M_glc__D_e, M_o2_e",
  required: true,
  default: "",
};

export const TARGET_COMPOUNDS: Setting = {
  id: "targetCompounds",
  kind: "text",
  label: "Metabolites the organism must be able to make",
  help: "The compounds that should become producible, written exactly as in the network, separated by commas.",
  pattern: "[A-Za-z0-9_][A-Za-z0-9_,;\\s.()\\[\\]-]{0,400}",
  format: "identifiers of the network, such as M_biomass_c",
  required: true,
  default: "",
};

export const CLUSTER_IDENTITY: Setting = {
  id: "clusterIdentity",
  kind: "number",
  label: "Identity to group reads into a locus",
  help: "Between 0 and 1. Lower it for a species with much variation, raise it when paralogues are being merged.",
  min: 0.7,
  max: 0.99,
  decimals: true,
  default: "0.85",
};

export const COUNT_TEST_ENGINE: Setting = {
  id: "countTestEngine",
  kind: "choice",
  label: "Engine of the test",
  help: "The three engines fit the counts differently. DESeq2 is the usual choice; edgeR is faster on many samples.",
  options: [
    { value: "DESeq2", label: "DESeq2" },
    { value: "edgeR", label: "edgeR" },
    { value: "edgeRD", label: "edgeR, dispersion estimated per gene" },
  ],
  default: "DESeq2",
};

export const MARKER_METHOD: Setting = {
  id: "markerMethod",
  kind: "choice",
  label: "Method that picks the taxa",
  help: "LEfSe ranks the taxa by the strength of the difference; the other three fit a count model and give a p value. Run two of them and keep what both find.",
  options: [
    { value: "lefse", label: "LEfSe" },
    { value: "aldex", label: "ALDEx2" },
    { value: "deseq2", label: "DESeq2" },
    { value: "edger", label: "edgeR" },
  ],
  default: "lefse",
};

export const METHYLATION_CONTEXT: Setting = {
  id: "methylationContext",
  kind: "choice",
  label: "Context of the cytosines",
  help: "In animals almost all methylation sits in CG. Plants also methylate CHG and CHH, which have to be looked at on their own.",
  options: [
    { value: "CG", label: "CG" },
    { value: "CHG", label: "CHG" },
    { value: "CHH", label: "CHH" },
  ],
  default: "CG",
};

export const METHYLATION_BIN: Setting = {
  id: "methylationBin",
  kind: "number",
  label: "Width of the bins compared",
  help: "The genome is cut into bins of this many bases and each bin is compared between the two conditions. Small bins find short regions but need more cytosines covered.",
  min: 100,
  max: 100000,
  default: "1000",
};

export const EPIALLELE_THRESHOLD: Setting = {
  id: "epialleleThreshold",
  kind: "choice",
  label: "Share of methylated sites that makes a read methylated",
  help: "A read counts as carrying a methylated epiallele when this share of its cytosines is methylated. Lower it to catch partly methylated molecules.",
  options: [
    { value: "0.3", label: "0.3" },
    { value: "0.5", label: "0.5" },
    { value: "0.7", label: "0.7" },
  ],
  default: "0.5",
};

export const CNV_BIN: Setting = {
  id: "cnvBin",
  kind: "size",
  label: "Width of the bins counted",
  help: "The reads of the cell are counted in bins of this width. Take 200k for a shallow single-cell library and 1M when there are few reads.",
  required: true,
  default: "200k",
};

export const COMPONENTS: Setting = {
  id: "components",
  kind: "number",
  label: "Number of components",
  help: "How many directions of variation the model keeps. Two is enough to separate two groups; take more when there are several groups.",
  min: 1,
  max: 10,
  default: "2",
};

export const FEATURES_KEPT: Setting = {
  id: "featuresKept",
  kind: "number",
  label: "Features kept per component",
  help: "Each component keeps only this many features of each table, which is what makes the result readable. Too small a value drops true signal.",
  min: 5,
  max: 500,
  default: "25",
};

export const GENE_EXTENSION: Setting = {
  id: "geneExtension",
  kind: "size",
  label: "How far a gene reaches",
  help: "A region counts for a gene when it falls in the gene's own neighbourhood or within this distance of it. The published default is 1M for human.",
  required: true,
  default: "50k",
};

export const GENOME_PACKAGE: Setting = {
  id: "genomePackage",
  kind: "choice",
  label: "Reference genome package",
  help: "The sequence around each mutation is read from this package, so it has to be the genome the variants were called against, and it has to be installed beside the tool.",
  options: [
    { value: "BSgenome.Hsapiens.UCSC.hg38", label: "Human, hg38" },
    { value: "BSgenome.Hsapiens.UCSC.hg19", label: "Human, hg19" },
    { value: "BSgenome.Mmusculus.UCSC.mm10", label: "Mouse, mm10" },
    { value: "BSgenome.Scerevisiae.UCSC.sacCer3", label: "Yeast, sacCer3" },
  ],
  default: "BSgenome.Hsapiens.UCSC.hg38",
};

export const PERMUTATIONS: Setting = {
  id: "permutations",
  kind: "number",
  label: "Number of permutations",
  help: "The p value is read from permuted data, so a small number gives a coarse p value. A thousand is the usual choice; a hundred is only for a first look.",
  min: 50,
  max: 10000,
  default: "1000",
};

export const DECONV_METHOD: Setting = {
  id: "deconvMethod",
  kind: "choice",
  label: "Method of deconvolution",
  help: "quanTIseq and EPIC give shares that add up to one, so they can be compared between cell types. MCP-counter and xCell give scores that can only be compared between samples.",
  options: [
    { value: "quantiseq", label: "quanTIseq" },
    { value: "epic", label: "EPIC" },
    { value: "mcp_counter", label: "MCP-counter" },
    { value: "xcell", label: "xCell" },
  ],
  default: "quantiseq",
};

export const RARE_WINDOW: Setting = {
  id: "rareWindow",
  kind: "size",
  label: "Width of the windows tested",
  help: "The rare variants are gathered in windows of this width and each window is tested as a whole. Take 10k to scan a genome and 5k when the regions of interest are short.",
  required: true,
  default: "10k",
};

export const CAPTURE_EFFICIENCY: Setting = {
  id: "captureEfficiency",
  kind: "choice",
  label: "Mean capture efficiency of the cells",
  help: "The share of the molecules of a cell that ended up in the library. Full-length protocols reach about 0.2, droplet protocols about 0.05. The value only sets the average: the efficiency of each cell is read from its own total.",
  options: [
    { value: "0.05", label: "0.05 (droplets)" },
    { value: "0.1", label: "0.1" },
    { value: "0.2", label: "0.2 (full length)" },
  ],
  default: "0.1",
};

export const GENE_PAIRS: Setting = {
  id: "genePairs",
  kind: "number",
  label: "Number of gene pairs in the classifier",
  help: "The classifier votes with this many pairs of genes, each pair saying which of its two genes is the higher. Few pairs keep it readable and hard to overfit.",
  min: 1,
  max: 25,
  default: "5",
};

export const TRAIT_TEST: Setting = {
  id: "traitTest",
  kind: "choice",
  label: "Test used on each trait",
  help: "Each trait is tested for being over-represented in the regions given. The binomial test is the default; Fisher is safer when a trait has very few variants in the catalogue.",
  options: [
    { value: "binomial", label: "Binomial" },
    { value: "fisher", label: "Fisher" },
    { value: "chisq", label: "Chi squared" },
  ],
  default: "binomial",
};

export const MCMC_ITERATIONS: Setting = {
  id: "mcmcIterations",
  kind: "size",
  label: "Length of the chain",
  help: "The model is fitted by sampling, so a longer chain gives a steadier answer. Four thousand steps are enough to see which genes stand out; a published study runs twenty thousand or more.",
  required: true,
  default: "4k",
};

export const BIN_RESOLUTION: Setting = {
  id: "binResolution",
  kind: "size",
  label: "Width of the bins of the map",
  help: "The width each bin of the contact map covers. It has to be the width the map was built with, not a value chosen here.",
  required: true,
  default: "40k",
};

export const CONTACT_DISTANCE: Setting = {
  id: "contactDistance",
  kind: "size",
  label: "Largest distance compared",
  help: "Contacts further apart than this are left out. Most of the signal of a Hi-C map sits under a few megabases, and the far pairs are mostly noise.",
  required: true,
  default: "2m",
};

export const SOM_GRID: Setting = {
  id: "somGrid",
  kind: "number",
  label: "Side of the map",
  help: "The genes are placed on a square grid of this many cells a side. Twenty is a good start; a larger grid separates finer programmes but needs more samples to be steady.",
  min: 5,
  max: 60,
  default: "20",
};

export const CELL_REFERENCE: Setting = {
  id: "cellReference",
  kind: "choice",
  label: "Reference of the cell types",
  help: "The panel of probes that tells the cell types apart. The blood panel covers seven kinds of blood cell; the other two are for tissue, with epithelial cells, fibroblasts and immune cells.",
  options: [
    { value: "centDHSbloodDMC.m", label: "Blood, seven cell types" },
    { value: "centEpiFibIC.m", label: "Tissue: epithelium, fibroblasts, immune cells" },
    { value: "centEpiFibFatIC.m", label: "Tissue with fat, four cell types" },
  ],
  default: "centDHSbloodDMC.m",
};

export const DECONV_ALGORITHM: Setting = {
  id: "deconvAlgorithm",
  kind: "choice",
  label: "Way of fitting the shares",
  help: "Robust regression is the usual choice. Constrained projection forces the shares to add up to one, and quadratic programming is the oldest of the three.",
  options: [
    { value: "RPC", label: "Robust regression" },
    { value: "CBS", label: "Quadratic programming" },
    { value: "CP", label: "Constrained projection" },
  ],
  default: "RPC",
};

export const PATHWAY_GENES: Setting = {
  id: "pathwayGenes",
  kind: "number",
  label: "Genes kept per pathway",
  help: "How many of the genes that respond most to each pathway are used to score it. A hundred is what the authors measured on their own data; a smaller number is more specific and noisier.",
  min: 10,
  max: 1000,
  default: "100",
};

export const ACTIVITY_METHOD: Setting = {
  id: "activityMethod",
  kind: "choice",
  label: "Way of scoring a regulator",
  help: "The linear model fits every regulator of the network at once, which separates regulators that share targets. The single model fits them one by one, and the weighted sum simply adds the targets up.",
  options: [
    { value: "mlm", label: "Linear model, all regulators at once" },
    { value: "ulm", label: "Linear model, one regulator at a time" },
    { value: "wsum", label: "Weighted sum of the targets" },
    { value: "viper", label: "VIPER" },
    { value: "ora", label: "Over-representation of the targets" },
  ],
  default: "mlm",
};

export const OFF_TARGET_BIN: Setting = {
  id: "offTargetBin",
  kind: "size",
  label: "Width of the bins counted",
  help: "The reads outside the capture are counted in bins of this width. Take 1M for an exome and 20k for a deeply sequenced panel; narrower bins hold too few reads to be read.",
  required: true,
  default: "1M",
};

export const REFERENCE_BUILD: Setting = {
  id: "referenceBuild",
  kind: "choice",
  label: "Reference genome of the reads",
  help: "The helper files that hold the GC content and the mappability of each bin exist for these builds only. It has to be the build the reads were aligned to.",
  options: [
    { value: "hg19", label: "Human hg19" },
    { value: "hg38", label: "Human hg38" },
    { value: "hg18", label: "Human hg18" },
    { value: "mm10", label: "Mouse mm10" },
    { value: "mm9", label: "Mouse mm9" },
  ],
  default: "hg19",
};

export const CROSS_TYPE: Setting = {
  id: "crossType",
  kind: "choice",
  label: "Kind of cross",
  help: "How the population was bred. It decides which genotypes are expected at each marker, so a wrong answer makes the whole map wrong.",
  options: [
    { value: "f2", label: "F2 intercross" },
    { value: "bc", label: "Backcross" },
    { value: "riself", label: "Recombinant inbred lines, by selfing" },
    { value: "risib", label: "Recombinant inbred lines, by sib mating" },
  ],
  default: "f2",
};

export const BOOTSTRAPS: Setting = {
  id: "bootstraps",
  kind: "number",
  label: "Bootstrap samples",
  help: "How many times the sharing of the reads between transcripts is drawn again, to measure how uncertain it is. Thirty is enough for a handful of samples; more costs time and disk and steadies the uncertainty of the transcripts that share their reads.",
  min: 10,
  max: 200,
  default: "30",
};

export const EMBEDDING_DIMENSIONS: Setting = {
  id: "embeddingDimensions",
  kind: "number",
  label: "Dimensions used",
  help: "How many of the first columns of the embedding are corrected. Twenty is the usual choice for a single-cell experiment; using more than the data holds only adds noise.",
  min: 2,
  max: 200,
  default: "20",
};

export const CELL_TYPE_COUNT: Setting = {
  id: "cellTypeCount",
  kind: "number",
  label: "Number of cell types",
  help: "How many types the spots are shared between. The tool needs the number in advance, so give what the tissue is expected to hold; too many types split one type in several, too few mix them.",
  min: 2,
  max: 30,
  default: "8",
};

export const DELTA_BETA: Setting = {
  id: "deltaBeta",
  kind: "number",
  decimals: true,
  label: "Smallest change in methylation",
  help: "How far the methylation of a site has to move between the groups to count, on the beta scale from 0 to 1. The tool also asks the site to be clearly unmethylated in one group and clearly methylated in the other, so a small value here does not loosen that.",
  min: 0.01,
  max: 1,
  default: "0.2",
};

export const PATHWAY_TEST: Setting = {
  id: "pathwayTest",
  kind: "choice",
  label: "What is compared along the pathway",
  help: "The mean looks for genes whose level moves between the two groups. The variance looks for genes that become more or less variable, which catches a pathway that loses its control without changing its average.",
  options: [
    { value: "mean", label: "The mean of each gene" },
    { value: "variance", label: "The variance of each gene" },
  ],
  default: "mean",
};

export const SPECTRAL_TEST: Setting = {
  id: "spectralTest",
  kind: "choice",
  label: "Test on the counts",
  help: "The negative binomial of edgeR is the safest on spectral counts, because it allows a protein to vary more than a Poisson would. The Poisson test is stricter and finds more, including more false ones; the quasi-likelihood test sits between the two.",
  options: [
    { value: "edger", label: "Negative binomial, edgeR" },
    { value: "poisson", label: "Poisson" },
    { value: "quasi", label: "Quasi-likelihood" },
  ],
  default: "edger",
};

export const NUCLEOSOME_ITERATIONS: Setting = {
  id: "nucleosomeIterations",
  kind: "size",
  label: "Length of the chain",
  help: "How many steps the sampler takes on each stretch of reads. Our own trial on a simulated chromosome found 82 of 180 nucleosomes with 4,000 steps and 145 with 50,000, for a run of about a minute and a half, so a long chain is worth its time here.",
  required: true,
  default: "50k",
};

export const PROFILE_BINS: Setting = {
  id: "profileBins",
  kind: "number",
  label: "Bins across a region",
  help: "Every region is cut in this many bins of its own width, so that regions of different lengths can be averaged. A hundred bins draw a smooth profile; fewer are steadier when the regions are short or the coverage thin.",
  min: 10,
  max: 500,
  default: "100",
};

export const NEIGHBOUR_RADIUS: Setting = {
  id: "neighbourRadius",
  kind: "number",
  label: "Radius of the neighbourhood",
  help: "How far from a cell another one still counts as a neighbour, in the units of the coordinates, usually microns. Fifty is a few cell widths; a large radius turns every pair into neighbours and hides the differences.",
  min: 5,
  max: 1000,
  default: "50",
};

export const STAT_METHODS: Setting = {
  id: "statMethods",
  kind: "choice",
  label: "Tests to run and join",
  help: "Which tests are run on the same counts before their p-values are joined. Two tests already show when a gene depends on the method; adding limma is useful when the samples are many.",
  options: [
    { value: "deseq,edger", label: "DESeq and edgeR" },
    { value: "deseq", label: "DESeq alone" },
    { value: "edger", label: "edgeR alone" },
    { value: "deseq,edger,limma", label: "DESeq, edgeR and limma" },
  ],
  default: "deseq,edger",
};

export const GENE_PROGRAMMES: Setting = {
  id: "geneProgrammes",
  kind: "number",
  label: "Number of gene programmes",
  help: "How many programmes the cells are described by. Each cell is then a mixture of them, and the tree is built on those mixtures. Three to six suit a simple path; more splits a programme in several.",
  min: 2,
  max: 30,
  default: "4",
};

export const VIEWPOINT_PRIMER: Setting = {
  id: "viewpointPrimer",
  kind: "text",
  label: "Primer of the viewpoint",
  help: "The sequence of the primer that reads out of the viewpoint. It is what places the viewpoint on the genome, so it has to match the reference exactly.",
  pattern: "[ACGTacgt]{10,80}",
  format: "10 to 80 letters among A, C, G and T, such as GATCCCAGCGAAGGAGCTCATACT",
  required: true,
  default: "",
};

export const FIRST_CUTTER: Setting = {
  id: "firstCutter",
  kind: "text",
  label: "Sequence of the first enzyme",
  help: "The site the first restriction enzyme cuts, which is what the fragments are counted on. GATC is the site of DpnII and MboI.",
  pattern: "[ACGTacgt]{4,12}",
  format: "4 to 12 letters among A, C, G and T, such as GATC",
  required: true,
  default: "GATC",
};

export const SECOND_CUTTER: Setting = {
  id: "secondCutter",
  kind: "text",
  label: "Sequence of the second enzyme",
  help: "The site the second enzyme cuts, used to trim the fragments of the first one. CATG is the site of NlaIII.",
  pattern: "[ACGTacgt]{4,12}",
  format: "4 to 12 letters among A, C, G and T, such as CATG",
  required: true,
  default: "CATG",
};

export const NETWORK_METHOD: Setting = {
  id: "networkMethod",
  kind: "choice",
  label: "Method of the network",
  help: "GRNBoost2 is the fast one and is what the method now recommends; GENIE3 is the original and takes far longer on the same data for a very similar network.",
  options: [
    { value: "grnboost2", label: "GRNBoost2" },
    { value: "genie3", label: "GENIE3" },
  ],
  default: "grnboost2",
};

export const MASS_TOLERANCE_PPM: Setting = {
  id: "massTolerancePpm",
  kind: "number",
  label: "Tolerance on the m/z (ppm)",
  help: "How far two measurements of the same ion may sit apart before they are taken for two ions. 2 suits an Orbitrap, 20 a time-of-flight instrument; too wide a value merges neighbouring compounds.",
  min: 0.5,
  max: 100,
  decimals: true,
  default: "5",
};

export const GENOTYPE_FIELD: Setting = {
  id: "genotypeField",
  kind: "choice",
  label: "Genotype field read in the VCF",
  help: "GT is the called genotype and is what a plain VCF holds. GP and PL hold the probability or the likelihood of each genotype and say more when the genotypes were imputed, but few files carry them.",
  options: [
    { value: "GT", label: "GT, the called genotype" },
    { value: "GP", label: "GP, posterior probabilities" },
    { value: "PL", label: "PL, likelihoods" },
  ],
  default: "GT",
};

export const FRAGMENTS_COUNTED: Setting = {
  id: "fragmentsCounted",
  kind: "choice",
  label: "Fragments counted",
  help: "By default only the first fragment of each pair is counted, so a pair counts once and the numbers read as fragments. Count all of them to see the two ends separately.",
  options: [
    { value: "first", label: "The first fragment of each pair" },
    { value: "all", label: "Every fragment" },
  ],
  default: "first",
};

export const REARRANGEMENT_DISTANCE: Setting = {
  id: "rearrangementDistance",
  kind: "choice",
  label: "Distance between gene orders",
  help: "Breakpoints count the neighbouring pairs that were broken, which is quick to read but saturates fast. Common intervals count the blocks the two orders share. The CREx distance counts the events, so one inversion is one, whatever its length.",
  options: [
    { value: "crex", label: "Number of events (CREx)" },
    { value: "breakpoints", label: "Broken neighbours" },
    { value: "common", label: "Common intervals" },
  ],
  default: "crex",
};

export const BINDING_MODEL: Setting = {
  id: "bindingModel",
  kind: "choice",
  label: "What the model reads",
  help: "The sequence alone is quick and is enough for a protein that reads bases. Adding the predicted structure helps for a protein that reads a loop or a stem, and multiplies the time by about five.",
  options: [
    { value: "sequence", label: "The sequence alone" },
    { value: "structure", label: "Sequence and predicted structure" },
  ],
  default: "sequence",
};

export const MIN_ALIGNMENT_SCORE: Setting = {
  id: "minAlignmentScore",
  kind: "number",
  label: "Alignment score at least",
  help: "A read whose V segment aligned below this score is dropped before the clonotypes are counted. Zero keeps everything; raising it removes the reads whose segment is in doubt.",
  min: 0,
  max: 1000,
  default: "0",
};

export const FOOTPRINT_LENGTHS: Setting = {
  id: "footprintLengths",
  kind: "text",
  label: "Lengths of the footprints kept",
  help: "Only reads of these lengths are used, separated by commas. Read them off the metaplots: a length is worth keeping when its reads pile up on the start codon in one frame.",
  pattern: "[0-9]{2}(,[0-9]{2})*",
  format: "one or more lengths of two digits, separated by commas, such as 28,29,30",
  required: true,
  default: "29",
};

export const PSITE_OFFSETS: Setting = {
  id: "psiteOffsets",
  kind: "text",
  label: "Offset of the P site",
  help: "How far the P site sits from the start of the read, one number per length kept, in the same order. Twelve is the usual offset for a footprint of twenty-nine bases.",
  pattern: "[0-9]{1,2}(,[0-9]{1,2})*",
  format: "one offset per length, separated by commas, such as 12,12,13",
  required: true,
  default: "12",
};

export const ISOLATION_WINDOW: Setting = {
  id: "isolationWindow",
  kind: "number",
  label: "Width of the isolation window (m/z)",
  help: "The width of each window the instrument fragmented, which has to match the method that acquired the run. Twenty-five is the usual SWATH window.",
  min: 2,
  max: 200,
  decimals: true,
  default: "25",
};

export const FRAGMENT_CORRELATION: Setting = {
  id: "fragmentCorrelation",
  kind: "number",
  label: "Correlation required between a fragment and its precursor",
  help: "A fragment joins a precursor when the two elute together this closely. Raising it gives cleaner spectra with fewer fragments; lowering it gathers more fragments and more of the neighbours as well.",
  min: 0.05,
  max: 0.95,
  decimals: true,
  default: "0.2",
};

export const PHENOTYPE_FRAMEWORK: Setting = {
  id: "phenotypeFramework",
  kind: "choice",
  label: "Framework of the test",
  help: "The mixed model is the one to use on a measurement, and it keeps the batch of the experiment as a random effect. Reference ranges suit a measurement whose normal interval is known, and Fisher's test a phenotype that is only present or absent.",
  options: [
    { value: "MM", label: "Mixed model" },
    { value: "RR", label: "Reference ranges" },
    { value: "FE", label: "Fisher's exact test" },
  ],
  default: "MM",
};

export const READING_FRAMES: Setting = {
  id: "readingFrames",
  kind: "choice",
  label: "Part of each transcript translated",
  help: "The longest stretch keeps, in the six frames, the one longest piece between two stop codons, which is the usual choice. Three frames keeps every piece of the three forward frames, which makes a far larger database and so a stricter error rate.",
  options: [
    { value: "longest", label: "The longest stretch between two stop codons" },
    { value: "three", label: "Every piece of the three forward frames" },
  ],
  default: "longest",
};

export const MIN_METH_DEPTH: Setting = {
  id: "minMethDepth",
  kind: "number",
  label: "Reads needed on a cytosine",
  help: "A cytosine covered by fewer reads than this is left out. Five is enough to tell a methylated cytosine from an unmethylated one; ten gives a usable value for the degree in between.",
  min: 1,
  max: 100,
  default: "5",
};

export const MAX_ISOFORMS: Setting = {
  id: "maxIsoforms",
  kind: "number",
  label: "Isoforms per locus, at most",
  help: "The model stops adding isoforms at this number. Ten covers nearly every gene; a smaller value makes the answer steadier when the coverage is thin.",
  min: 1,
  max: 20,
  default: "10",
};

export const PROFILE_WINDOW: Setting = {
  id: "profileWindow",
  kind: "number",
  label: "Bases shown either side",
  help: "How far the profile reaches on each side of the feature. A thousand bases suit a transcription start site; take more to see a whole domain around it.",
  min: 100,
  max: 20000,
  default: "1000",
};

export const SEGMENT_LABELS: Setting = {
  id: "segmentLabels",
  kind: "number",
  label: "Number of labels",
  help: "How many kinds of segment the model may use. Each label ends up standing for one behaviour of the signal, such as a peak or a quiet stretch. Four is enough for one track; take ten to twenty when several tracks go in together.",
  min: 2,
  max: 40,
  default: "4",
};

export const PEAK_SD: Setting = {
  id: "peakSd",
  kind: "number",
  label: "Threshold, in standard deviations",
  help: "A region is called when its read density rises this many standard deviations above what the same number of reads scattered at random would give. Four is the usual choice; lower it to catch weaker regions and get more of them wrong.",
  min: 1,
  max: 12,
  decimals: true,
  default: "4",
};

export const PLOT_COLUMNS: Setting = {
  id: "plotColumns",
  kind: "number",
  label: "Columns of the plot",
  help: "The sequences are laid out over this many columns. One column gives each sequence its own full-width row, which suits a handful of them; four or five fit a whole genome on a page.",
  min: 1,
  max: 8,
  default: "1",
};

export const MIN_REGION_CPGS: Setting = {
  id: "minRegionCpgs",
  kind: "number",
  label: "Cytosines needed in a region",
  help: "A region is reported only when this many measured cytosines in a row depart from the others. Seven is the published default; lower it for an array, whose cytosines are far apart.",
  min: 3,
  max: 50,
  default: "7",
};

export const MIN_JUNCTION_READS: Setting = {
  id: "minJunctionReads",
  kind: "number",
  label: "Reads needed on a junction",
  help: "A junction seen by fewer reads than this is dropped. Two already removes most of the alignment errors; raise it when the library is deep and you only want the junctions that carry weight.",
  min: 1,
  max: 1000,
  default: "2",
};

export const TRANSCRIPTS_SHOWN: Setting = {
  id: "transcriptsShown",
  kind: "number",
  label: "Transcripts drawn",
  help: "Only the transcripts carrying the most reads are drawn, this many of them. A handful keeps the picture readable.",
  min: 1,
  max: 40,
  default: "6",
};

export const TARGET_DB: Setting = {
  id: "targetDb",
  kind: "choice",
  label: "Database of predicted targets",
  help: "Where the miRNA-target pairs come from. TargetScan and PicTar predict from the sequence, miRanda scores the pairing, and TarBase holds pairs shown by an experiment, so it is the smallest and the surest.",
  options: [
    { value: "targetscan", label: "TargetScan" },
    { value: "miranda", label: "miRanda" },
    { value: "pictar", label: "PicTar" },
    { value: "mirtarget2", label: "miRTarget2" },
    { value: "tarbase", label: "TarBase (experiments)" },
  ],
  default: "targetscan",
};

export const QTL_MODEL: Setting = {
  id: "qtlModel",
  kind: "choice",
  label: "Model fitted at each marker",
  help: "The additive model gives each founder haplotype one effect, which is the usual choice and the steadier one. The full model also fits the effect of each pair of haplotypes, which needs many more animals to say anything.",
  options: [
    { value: "additive", label: "Additive" },
    { value: "full", label: "Full, with the pairs" },
  ],
  default: "additive",
};

export const ANNOTATION_BUILD: Setting = {
  id: "annotationBuild",
  kind: "choice",
  label: "Genome the annotation belongs to",
  help: "The build the regions and the annotation were written against. It names the genome sequence the report loads, so a wrong answer makes the report read the wrong sequence.",
  options: [
    { value: "hg19", label: "Human hg19" },
    { value: "hg38", label: "Human hg38" },
    { value: "mm10", label: "Mouse mm10" },
    { value: "mm39", label: "Mouse mm39" },
    { value: "dm6", label: "Fly dm6" },
    { value: "ce11", label: "Worm ce11" },
  ],
  default: "hg19",
};

export const LOCUS_TAG: Setting = {
  id: "locusTag",
  kind: "text",
  label: "Locus tag prefix",
  help: "The prefix of the identifier given to each gene found, as in ECO_00010. A submission to a public database needs the prefix that was registered with it; for your own work any short word of letters and digits will do.",
  pattern: "[A-Za-z][A-Za-z0-9_]{1,19}",
  format: "2 to 20 letters, digits or underscores, starting with a letter, such as ECO",
  required: true,
  default: "LOCUS",
};

export const TELOMERE_CLADE: Setting = {
  id: "telomereClade",
  kind: "choice",
  label: "Telomeric repeat searched",
  help: "Which repeat sits at the chromosome ends. Plants carry TTTAGGG and animals TTAGGG; with the last choice the tool looks for whatever short repeat is most common at the ends, which suits fungi, protists and anything unexpected.",
  options: [
    { value: "plant", label: "Plant, TTTAGGG" },
    { value: "animal", label: "Animal, TTAGGG" },
    { value: "other", label: "Found in the sequence" },
  ],
  default: "other",
};

export const MIN_TELOMERE_REPEATS: Setting = {
  id: "minTelomereRepeats",
  kind: "number",
  label: "Repeats needed at an end",
  help: "How many copies of the repeat have to sit at the end of a sequence before it counts as a telomere. A hundred is the published default and keeps a stray match from passing; lower it for a draft assembly whose ends are clipped.",
  min: 10,
  max: 2000,
  default: "100",
};

export const CIRCOS_TRACK: Setting = {
  id: "circosTrack",
  kind: "choice",
  label: "How the values are drawn",
  help: "The shape of the ring that carries the values. Points suit scattered measurements, a line a continuous signal, bars a count per bin, and the heat map shows the whole ring at a glance when the numbers are too dense to separate.",
  options: [
    { value: "point", label: "Points" },
    { value: "line", label: "Line" },
    { value: "b", label: "Bars" },
    { value: "heatmap", label: "Heat map" },
  ],
  default: "point",
};

export const GP_ITERATIONS: Setting = {
  id: "gpIterations",
  kind: "number",
  label: "Fitting steps per profile",
  help: "How many steps the optimiser takes while fitting the Gaussian process of each profile. A hundred is enough for a dozen time points; more costs time and changes little.",
  min: 10,
  max: 1000,
  default: "100",
};

export const NETWORK_GENES: Setting = {
  id: "networkGenes",
  kind: "number",
  label: "Genes put in the network",
  help: "The genes that changed the most are taken as the regulators of the network, this many of them. The work grows with the square of the number, so a few hundred is quick and a few thousand takes minutes.",
  min: 20,
  max: 10000,
  default: "500",
};

export const COMPARISON_WINDOW: Setting = {
  id: "comparisonWindow",
  kind: "number",
  label: "Window compared, in bases",
  help: "The two profiles are compared window by window, each this wide. A few thousand bases hold one peak and its surroundings, which is what the metrics are made for.",
  min: 200,
  max: 100000,
  default: "5000",
};

export const MS_LEVEL: Setting = {
  id: "msLevel",
  kind: "choice",
  label: "Spectra measured",
  help: "Which spectra the metrics are computed on. MS1 describes the survey scans and the chromatography; MS2 describes the fragment spectra, which is what an identification run is judged on.",
  options: [
    { value: "1", label: "MS1, the survey scans" },
    { value: "2", label: "MS2, the fragment spectra" },
  ],
  default: "2",
};

export const SCORE_COLUMN: Setting = {
  id: "scoreColumn",
  kind: "text",
  label: "Column holding the score",
  help: "The name of the column of the identification table that carries the match score, written as the search engine spells it, such as mvh for MyriMatch or xcorr for Comet. It is copied into the alignment as the quality of the match.",
  pattern: "[A-Za-z_][A-Za-z0-9_.]{0,39}",
  format: "the name of a column, such as mvh",
  required: true,
  default: "mvh",
};

export const MIN_UTR_COVERAGE: Setting = {
  id: "minUtrCoverage",
  kind: "number",
  label: "Reads needed over a 3' UTR",
  help: "A 3' UTR covered less deeply than this is left out, because its drop in coverage says nothing about where the transcript ends. Five is a reasonable floor for a whole transcriptome.",
  min: 1,
  max: 200,
  default: "5",
};

export const REPORTED_GENES: Setting = {
  id: "reportedGenes",
  kind: "number",
  label: "Genes listed in the report",
  help: "How many of the best ranked genes are written out in full, with their numbers and their picture. The complete table is written beside the report whatever this says.",
  min: 5,
  max: 500,
  default: "50",
};

export const MAX_PROBE_DISTANCE: Setting = {
  id: "maxProbeDistance",
  kind: "number",
  label: "Largest gap inside a region",
  help: "Two neighbouring measured positions belong to the same region when no more than this many bases separate them. Two hundred follows the published default, where methylation stops being shared beyond that distance.",
  min: 20,
  max: 10000,
  default: "200",
};

export const MIN_M_DIFFERENCE: Setting = {
  id: "minMDifference",
  kind: "number",
  label: "Smallest difference tested",
  help: "A region is only tested when the median methylation of the two samples differs by at least this much on the M scale, where 1.4 is about twenty points of percentage near the middle of the range. It keeps the testing on the regions that could matter.",
  min: 0.1,
  max: 10,
  decimals: true,
  default: "1.4",
};

export const COLUMN_GROUPS: Setting = {
  id: "columnGroups",
  kind: "text",
  label: "Groups of columns compared",
  help: "How the column variables, such as tissues or time points, are grouped before the mean is tested, written as sizes separated by commas. With 3,3 the first three columns are expected to share a mean and the last three another; with a single number all the columns are expected to share one mean. The sizes must add up to the number of column variables.",
  pattern: "[0-9]{1,3}([,; ][0-9]{1,3}){0,19}",
  format: "sizes separated by commas, such as 3,3",
  required: true,
  default: "3,3",
};

export const MIN_REGION_COVERAGE: Setting = {
  id: "minRegionCoverage",
  kind: "number",
  label: "Coverage a region must reach",
  help: "A stretch counts as a region only where this many reads cover each base. Set it a few times above the background depth of the library: too low and the whole chromosome becomes one region, too high and the quieter exons are lost.",
  min: 1,
  max: 10000,
  default: "15",
};

export const MIN_REGION_LENGTH: Setting = {
  id: "minRegionLength",
  kind: "number",
  label: "Shortest region kept, in bases",
  help: "A region shorter than this is dropped. Fifty bases is about half a read and keeps single-read spikes out; raise it to exon length when you only want whole features.",
  min: 10,
  max: 100000,
  default: "50",
};

export const ALLELE_BIN: Setting = {
  id: "alleleBin",
  kind: "number",
  label: "Width of the bins around a SNP, in bases",
  help: "The neighbourhood of each SNP is cut into bins this wide, which is how the read counts are summarised around it. Twenty-five bases is the published default; the allele counts at the SNP itself do not depend on it.",
  min: 5,
  max: 1000,
  default: "25",
};

export const EMD_BIN: Setting = {
  id: "emdBin",
  kind: "number",
  label: "Width of the histogram bins",
  help: "The two distributions are turned into histograms with bins this wide before the earth mover's distance is measured, in the units of the table. Keep it small against the spread of the values, since the distance is counted in bins.",
  min: 0.01,
  max: 10,
  decimals: true,
  default: "0.2",
};

export const MIN_SENSITIVITY: Setting = {
  id: "minSensitivity",
  kind: "number",
  label: "Sensitivity required",
  help: "The share of the first group a single gene must catch for its threshold to count as a classifier. Asking for 0.9 with the same specificity is a hard test, which is the point: few genes pass, and those that do separate the groups on their own.",
  min: 0.5,
  max: 0.99,
  decimals: true,
  default: "0.9",
};

export const MIN_SPECIFICITY: Setting = {
  id: "minSpecificity",
  kind: "number",
  label: "Specificity required",
  help: "The share of the second group the same threshold must leave out. Lower it when one group is mixed and a marker only needs to be sure in one direction.",
  min: 0.5,
  max: 0.99,
  decimals: true,
  default: "0.9",
};

export const PATHWAY_GENOME: Setting = {
  id: "pathwayGenome",
  kind: "choice",
  label: "Genome the regions belong to",
  help: "Which gene annotation the positions are read against. Only these four builds are shipped with the tool, so regions from another assembly have to be lifted over first.",
  options: [
    { value: "hg38", label: "Human hg38" },
    { value: "hg19", label: "Human hg19" },
    { value: "mm10", label: "Mouse mm10" },
    { value: "mm9", label: "Mouse mm9" },
  ],
  default: "hg38",
};

export const SEARCH_RADIUS: Setting = {
  id: "searchRadius",
  kind: "number",
  label: "Distance searched around a region, in bases",
  help: "A region is linked to the genes whose body or promoter lies within this distance. A hundred and fifty thousand bases is the published default and catches the distant enhancers; shorten it to a few thousand when you only want the gene a peak sits on.",
  min: 1000,
  max: 1000000,
  default: "150000",
};

export const CNV_REGION: Setting = {
  id: "cnvRegion",
  kind: "text",
  label: "Region whose copies are counted",
  help: "The sequence name, then the first and last positions of the gene or segment to judge, as in chr1:161592986-161601753. The step counts the reads in a wider stretch around it so that the segment stands out against its neighbourhood.",
  pattern: "[A-Za-z0-9_.|-]{1,60}:[0-9]{1,10}-[0-9]{1,10}",
  format: "a region, such as chr1:161592986-161601753",
  required: true,
  default: "",
};

export const CNV_WINDOW: Setting = {
  id: "cnvWindow",
  kind: "number",
  label: "Width of the counting windows, in bases",
  help: "Reads are counted in windows this wide before the segments are drawn. A thousand bases suits a gene of a few kilobases; widen it for a whole-genome scan, where narrow windows only add noise.",
  min: 100,
  max: 100000,
  default: "1000",
};

export const COPY_GROUPS: Setting = {
  id: "copyGroups",
  kind: "number",
  label: "Number of copy number groups",
  help: "How many groups the samples are sorted into, which is the number of different copy numbers you expect to see. Three covers one, two and three copies; add one for every further state.",
  min: 2,
  max: 8,
  default: "3",
};

export const AHP_SIMULATIONS: Setting = {
  id: "ahpSimulations",
  kind: "number",
  label: "Simulations for the inconsistency ratio",
  help: "How many random matrices are drawn to judge whether the judgements are consistent. Five hundred is the usual number; more only steadies the last digits of the ratio.",
  min: 0,
  max: 5000,
  default: "500",
};

export const Y_PROBE_THRESHOLD: Setting = {
  id: "yProbeThreshold",
  kind: "number",
  label: "Variation a Y probe must show",
  help: "Only the Y chromosome probes whose variation across the samples is in the top share are kept, which is how probes that say nothing are dropped. The value is a divisor: 3 keeps the most variable third, 4 the most variable quarter.",
  min: 2,
  max: 10,
  default: "3",
};

export const REPEAT_SENSITIVITY: Setting = {
  id: "repeatSensitivity",
  kind: "choice",
  label: "Sensitivity of the self-alignment",
  help: "How hard the aligner looks for similar stretches before the families are built. Low is quick and finds the recent, well preserved copies; high finds the old and diverged ones and costs much more time on a large genome.",
  options: [
    { value: "0", label: "Lowest, quickest" },
    { value: "1", label: "Low" },
    { value: "2", label: "Middle" },
    { value: "3", label: "High" },
    { value: "4", label: "Highest, slowest" },
  ],
  default: "2",
};

export const GROUP_COVERAGE: Setting = {
  id: "groupCoverage",
  kind: "number",
  label: "Overlap needed to join a family",
  help: "The share of its length that two copies must share before they are put in the same family. Near one the families are tight and a truncated copy starts its own; around 0.8 the truncated copies join the family they came from.",
  min: 0.1,
  max: 1,
  decimals: true,
  default: "0.8",
};

export const MIN_COPIES: Setting = {
  id: "minCopies",
  kind: "number",
  label: "Copies needed for a family",
  help: "A family is reported only when it has at least this many copies. Three keeps the pairs out, which is useful because two similar stretches are often a segmental duplication rather than a repeated element.",
  min: 2,
  max: 100,
  default: "3",
};
export const MIN_SET_SIZE: Setting = {
  id: "minSetSize",
  kind: "number",
  label: "Smallest gene set tested",
  help: "A gene set with fewer genes than this in your ranking is dropped. Ten is the usual floor: below it a single gene decides the result and the p-values become unstable.",
  min: 2,
  max: 1000,
  default: "10",
};

export const COMPARED_DEPTH: Setting = {
  id: "comparedDepth",
  kind: "number",
  label: "How far down the lists are compared",
  help: "The two rankings are compared from their first entry down to this depth, one depth at a time. Set it to the part of the list you would actually look at, a few hundred entries at most, since agreement far down the list says little.",
  min: 5,
  max: 100000,
  default: "100",
};

export const HILBERT_LEVEL: Setting = {
  id: "hilbertLevel",
  kind: "number",
  label: "Level of the curve",
  help: "The curve has four to the power of this number of cells, so level 9 gives 262,144 cells and level 11 gives 4,194,304. Choose the level so that a cell holds about as many bases as the resolution of your data; a level too high draws single bins as specks, a level too low hides them.",
  min: 3,
  max: 11,
  default: "9",
};

export const HETEROZYGOSITY: Setting = {
  id: "heterozygosity",
  kind: "number",
  label: "Rate of difference between the two copies",
  help: "The share of bases that differ between the two copies of the genome: 0.001 means one base in a thousand, which is about what a human carries. Indels are added at a tenth of that rate and large rearrangements at a thousandth, as pIRS itself does.",
  min: 0.00001,
  max: 0.1,
  decimals: true,
  default: "0.001",
};

export const MODULE_COUNT: Setting = {
  id: "moduleCount",
  kind: "number",
  label: "Number of modules looked for",
  help: "How many blocks of rows and columns the search tries to pull out, one after another. Ask for a few more than you expect: a module found on noise has a low score and is easy to drop afterwards.",
  min: 1,
  max: 100,
  default: "10",
};

export const WINDOW_PROBES: Setting = {
  id: "windowProbes",
  kind: "number",
  label: "Probes in a window",
  help: "Each window holds this many neighbouring probes, and one dependency model is fitted per window. Ten is the usual choice: fewer probes make the model noisy, more spread a local dependency over a region too wide to interpret.",
  min: 3,
  max: 100,
  default: "10",
};

export const EDGE_PROBABILITY: Setting = {
  id: "edgeProbability",
  kind: "number",
  label: "Smallest probability an edge must reach",
  help: "An edge is kept when the models that include it hold at least this much of the posterior weight. Half is a reasonable floor and 0.9 keeps only the edges the data make hard to doubt.",
  min: 0.01,
  max: 1,
  decimals: true,
  default: "0.5",
};

export const TIME_POINTS: Setting = {
  id: "timePoints",
  kind: "number",
  label: "Time points per replicate",
  help: "How many measurements each replicate holds, in order. The rows of the table are read as one replicate after another, so the total number of rows must be a multiple of this number.",
  min: 2,
  max: 1000,
  default: "12",
};

export const MIN_VARIANT_DEPTH: Setting = {
  id: "minVariantDepth",
  kind: "number",
  label: "Reads a variant must be covered by",
  help: "A call whose DP field is under this is dropped. Ten reads is the usual floor for a confident genotype on a diploid sample; raise it on deep data, lower it only if you mean to keep thin evidence.",
  min: 1,
  max: 10000,
  default: "10",
};

export const FORMULAS_KEPT: Setting = {
  id: "formulasKept",
  kind: "number",
  label: "Formulas kept per feature",
  help: "How many candidate formulas are written for each measured feature, best score first. Keep a handful: the right one is rarely alone, and seeing the runners up tells you how much the mass alone decides.",
  min: 1,
  max: 100,
  default: "5",
};

export const SURVIVAL_FIT: Setting = {
  id: "survivalFit",
  kind: "choice",
  label: "How the curve is fitted",
  options: [
    { value: "ml", label: "Maximum likelihood" },
    { value: "ls", label: "Least squares" },
    { value: "franken", label: "Weighted least squares (Franken)" },
  ],
  help: "Maximum likelihood treats the colony counts as counts, which is what they are, and is the usual choice. Least squares works on the logarithm of the surviving fraction and gives more weight to the high doses, where the counts are small.",
  default: "ml",
};

export const PROBE_TEST: Setting = {
  id: "probeTest",
  kind: "choice",
  label: "Test used on each probe",
  options: [
    { value: "t", label: "Ordinary t test" },
    { value: "modt", label: "Moderated t test" },
    { value: "rots", label: "Reproducibility optimised (ROTS)" },
  ],
  help: "The moderated test borrows variance across probes and is the safer choice on few samples. The ordinary test assumes nothing of the kind. ROTS picks its own statistic to make the result as reproducible as possible, and takes much longer.",
  default: "modt",
};

export const MIN_SEGMENT_PROBES: Setting = {
  id: "minSegmentProbes",
  kind: "number",
  label: "Probes a segment must hold",
  help: "A segment supported by fewer probes than this is merged into its neighbour. Ten is a sensible floor on an array; raise it when the profile is noisy and you only want the large events.",
  min: 2,
  max: 1000,
  default: "10",
};

export const SCORE_THRESHOLD: Setting = {
  id: "scoreThreshold",
  kind: "number",
  label: "Score a prediction must reach",
  help: "Predictions scoring under this are left out of the comparison. Moving it draws the whole trade-off: a low threshold keeps the uncertain predictions, which lowers what remains unknown but raises what is said wrongly.",
  min: 0,
  max: 1,
  decimals: true,
  default: "0.5",
};

export const BIAS_ALLOWED: Setting = {
  id: "biasAllowed",
  kind: "number",
  label: "Bias allowed, in percent",
  help: "A concentration stays in the linear range while the measured value differs from the expected one by less than this. Twenty percent is the usual rule for a lower limit of quantification; fifteen is stricter and shortens the range.",
  min: 1,
  max: 100,
  decimals: true,
  default: "20",
};

export const PATHWAY_TOPOLOGY_METHOD: Setting = {
  id: "pathwayTopologyMethod",
  kind: "choice",
  label: "Method used on the pathway",
  options: [
    { value: "TAPPA", label: "TAPPA, connectivity index per sample" },
    { value: "PRS", label: "PRS, weight by downstream genes" },
    { value: "TopologyGSA", label: "TopologyGSA, means and covariances" },
    { value: "DEGraph", label: "DEGraph, test in the graph Fourier basis" },
  ],
  help: "Each method uses the shape of the pathway differently. TAPPA scores every sample from the expression of connected genes, PRS weighs a changed gene by how many genes lie downstream of it, TopologyGSA compares means and covariance structures, and DEGraph tests in a basis built from the graph itself.",
  default: "TAPPA",
};

export const SIMILARITY_MEASURE: Setting = {
  id: "similarityMeasure",
  kind: "choice",
  label: "How two terms are compared",
  help: "Lin and Jiang-Conrath both scale the information the two terms share by the information each carries, so they stay between 0 and 1. Resnik only counts what they share, so a pair deep in the ontology scores high whatever the terms themselves are.",
  options: [
    { value: "Lin", label: "Lin" },
    { value: "Resnik", label: "Resnik" },
    { value: "JiangConrath", label: "Jiang-Conrath" },
  ],
  default: "Lin",
};

export const SIGNATURE_GENES: Setting = {
  id: "signatureGenes",
  kind: "number",
  label: "Genes kept in the signature",
  help: "How many of the genes that separate the two training groups are used to score the other samples, strongest first. A few dozen is the usual choice: a longer list adds genes whose behaviour is close to noise.",
  min: 5,
  max: 2000,
  default: "50",
};

export const CIS_TEST_STATISTIC: Setting = {
  id: "cisTestStatistic",
  kind: "choice",
  label: "Statistic used on each gene",
  help: "The weighted Cramer-von Mises statistic compares the whole distribution of expression between copy number states, so it also catches a change in spread. The Wilcoxon-Mann-Whitney one only compares the middle, which is steadier on few samples.",
  options: [
    { value: "wcvm", label: "Weighted Cramer-von Mises" },
    { value: "wmw", label: "Wilcoxon-Mann-Whitney" },
  ],
  default: "wcvm",
};

export const TRIPLETS_KEPT: Setting = {
  id: "tripletsKept",
  kind: "number",
  label: "Triplets written out",
  help: "Only this many triplets are kept, the strongest first. The search looks at every pair for every third gene, so the list has to be cut somewhere.",
  min: 5,
  max: 5000,
  default: "50",
};

export const CORRELATION_CHANGE: Setting = {
  id: "correlationChange",
  kind: "number",
  label: "Change in correlation required",
  help: "A pair is only examined when its correlation moves by at least this much between the low and the high third of the third gene. Correlations run from -1 to 1, so 0.5 is already a clear change and keeps the search short.",
  min: 0.1,
  max: 2,
  decimals: true,
  default: "0.5",
};

export const FOLD_ENRICHMENT: Setting = {
  id: "foldEnrichment",
  kind: "number",
  label: "Enrichment a bin must reach",
  help: "A bin is called only if its signal is at least this many times what the fitted background predicts there. Four is strict and keeps nearly every call right; two finds more and lets more noise through.",
  min: 1,
  max: 100,
  decimals: true,
  default: "4",
};

export const ALIGNMENT_TYPE: Setting = {
  id: "alignmentType",
  kind: "choice",
  label: "How reads are aligned to the amplicon",
  help: "A local alignment matches the best stretch of each read, which suits reads that run past the amplicon or stop early. A global one forces the whole read to line up end to end, and an overlap alignment only pins the ends that meet.",
  options: [
    { value: "local", label: "Local" },
    { value: "global", label: "Global" },
    { value: "overlap", label: "Overlap" },
  ],
  default: "local",
};

export const MAX_PLOIDY: Setting = {
  id: "maxPloidy",
  kind: "number",
  label: "Largest number of copies considered",
  help: "The search tries every whole number of copies up to this one for each segment. Six covers nearly every tumour; raising it makes the fit slower and lets an odd segment pull the whole estimate.",
  min: 2,
  max: 12,
  default: "6",
};

export const SQTL_MODEL: Setting = {
  id: "sqtlModel",
  kind: "choice",
  label: "Model fitted on each exon",
  help: "The linear model takes the share of reads that keep the exon as it is, which is the usual choice. The binomial model counts kept and skipped reads instead, which suits an exon measured on few reads.",
  options: [
    { value: "lm", label: "Linear" },
    { value: "glm", label: "Binomial" },
  ],
  default: "lm",
};

export const METHYLATION_ANALYSES: Setting = {
  id: "methylationAnalyses",
  kind: "choice",
  label: "What is compared at each probe",
  help: "The average methylation is what almost every study reports. Adding the spread also tests whether one group varies more than the other, which is the signal in a mixed tissue or an early tumour.",
  options: [
    { value: "DiffMean", label: "The average only" },
    { value: "DiffMean,DiffVar", label: "The average and the spread" },
  ],
  default: "DiffMean",
};
export const MIN_PROBABILITY: Setting = {
  id: "minProbability",
  kind: "number",
  label: "Probability a call must reach",
  help: "The model gives every gene or subject a probability, and only those above this line are called. 0.9 is the usual choice; lower it to see the borderline cases as well.",
  min: 0.5,
  max: 0.999,
  decimals: true,
  default: "0.9",
};

export const INFERENCE_METHOD: Setting = {
  id: "inferenceMethod",
  kind: "choice",
  label: "How the model is fitted",
  help: "The expectation-maximisation fit is quick and steady and is enough to rank the subjects. Sampling takes much longer and gives a spread around each probability as well.",
  options: [
    { value: "EM", label: "Expectation-maximisation" },
    { value: "mcmc", label: "Sampling" },
  ],
  default: "EM",
};

export const MIN_OBSERVED_GENES: Setting = {
  id: "minObservedGenes",
  kind: "number",
  label: "Genes a set must share with the list",
  help: "A set holding fewer than this many of the genes on the list is not tested at all. Three keeps the test honest: below it a single gene decides the p-value.",
  min: 1,
  max: 100,
  default: "3",
};

export const SIGNAL_TO_NOISE_CUTOFF: Setting = {
  id: "signalToNoiseCutoff",
  kind: "number",
  label: "Signal to noise a link must reach",
  help: "Each possible link is scored by how much more likely it is under the signal than under the noise. 50 keeps the links that stand out clearly; 5 keeps far more of them, true ones and false ones alike.",
  min: 2,
  max: 10000,
  default: "50",
};

export const BLOCK_METHOD: Setting = {
  id: "blockMethod",
  kind: "choice",
  label: "Way of splitting the blocks",
  help: "DISCO-SCA rotates one joint decomposition until the shared and the separate parts fall apart, JIVE fits them one after the other, and O2PLS works from the covariance between the two blocks. All three answer the same question in a different way.",
  options: [
    { value: "DISCOSCA", label: "DISCO-SCA" },
    { value: "JIVE", label: "JIVE" },
    { value: "O2PLS", label: "O2PLS" },
  ],
  default: "DISCOSCA",
};

export const SPECIFIC_COMPONENTS: Setting = {
  id: "specificComponents",
  kind: "number",
  label: "Components kept for each block alone",
  help: "How many directions of variation are left to each block on its own, beside the shared ones. Two is a sensible start; raise it when a block clearly carries more of its own structure.",
  min: 1,
  max: 10,
  default: "2",
};

export const SCORING_METHOD: Setting = {
  id: "scoringMethod",
  kind: "choice",
  label: "Way of scoring a set in a sample",
  help: "GSVA and ssGSEA both rank the genes inside each sample, which makes the scores comparable between samples; singscore and Plage are quicker, the Z-score is the plainest of all, and AUCell asks instead how high the set sits in the sample's own ranking.",
  options: [
    { value: "GSVA", label: "GSVA" },
    { value: "ssGSEA", label: "ssGSEA" },
    { value: "singscore", label: "singscore" },
    { value: "Plage", label: "Plage" },
    { value: "Z-score", label: "Z-score" },
    { value: "AUCell", label: "AUCell" },
  ],
  default: "GSVA",
};

export const BUFFER_SIZE: Setting = {
  id: "bufferSize",
  kind: "size",
  label: "Buffer around each window",
  help: "Each window is widened by this much on both sides, so that a variant near the edge is still worked back from its neighbours. A quarter of the window is the usual choice.",
  required: true,
  default: "250k",
};

export const IMPUTATION_R2: Setting = {
  id: "imputationR2",
  kind: "number",
  label: "Quality a restored value must reach",
  help: "Every value put back comes with the share of its variance the neighbours explain. Under this line it is dropped, because too little of it is really known. 0.6 is the usual floor.",
  min: 0.1,
  max: 0.99,
  decimals: true,
  default: "0.6",
};
