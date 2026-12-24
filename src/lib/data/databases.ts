import type { Setting, ToolSetting } from "../types";

/**
 * A database that a step needs. {set.<id>} belongs in `prepare`: it becomes the line that puts the database
 * in `folder`. The functions it calls are written at the top of the script (see DATABASE_FUNCTIONS in pipeline.ts).
 */
interface DatabaseChoice {
  value: string;
  /** What it holds, then its size on disk and the memory it takes. */
  label: string;
  /** Name of the copy that is kept for the next runs. It holds the date, so that a newer version is another copy. */
  name: string;
  /** Command that writes the database in the current folder. */
  get: string;
}

function database(
  setting: { id: string; label: string; help: string; shared?: boolean; default: string },
  folder: string,
  choices: DatabaseChoice[],
  own?: string | { label: string; build: string },
): ToolSetting {
  const mine = typeof own === "string" ? { label: own, build: `own_database ${folder}` } : own;
  const options = [...choices.map(({ value, label }) => ({ value, label })), ...(mine ? [{ value: "own", label: mine.label }] : [])];
  return {
    setting: { ...setting, kind: "choice", options } as Setting,
    text: Object.fromEntries([...choices.map((c) => [c.value, `get_database ${c.name} ${folder} ${c.get}`]), ...(mine ? [["own", mine.build]] : [])]),
  };
}

const KRAKEN = "https://genome-idx.s3.amazonaws.com/kraken";
const KAIJU = "https://kaiju-idx.s3.eu-central-1.amazonaws.com/2026";
const SYLPH = "https://storage.googleapis.com/sylph-stuff";
const CELLTYPIST = "https://celltypist.cog.sanger.ac.uk/models";
const SORTMERNA = "https://github.com/sortmerna/sortmerna/releases/download/v4.3.4";

/** Shared: Bracken must read the database that Kraken2 used. */
export const KRAKEN_DATABASE = database(
  {
    id: "krakenDatabase",
    label: "Kraken2 database",
    help: "Only the organisms of the database can be found. The script downloads it once and keeps it for the next runs.",
    shared: true,
    default: "general",
  },
  "kraken_db",
  [
    { value: "general", label: "Bacteria, archaea, viruses, fungi, protozoa, human (8 GB)", name: "k2_pluspf_08_GB_20261022", get: `download ${KRAKEN}/k2_pluspf_08_GB_20261022.tar.gz` },
    { value: "viral", label: "Viruses only (1.2 GB)", name: "k2_viral_20261022", get: `download ${KRAKEN}/k2_viral_20261022.tar.gz` },
    { value: "silva", label: "16S gene of bacteria and archaea, SILVA 138 (0.1 GB)", name: "k2_16S_silva138", get: `download ${KRAKEN}/16S_Silva138_20200326.tgz` },
  ],
  "My own, in the folder kraken_db",
);

export const KAIJU_DATABASE = database(
  {
    id: "kaijuDatabase",
    label: "Kaiju database",
    help: "Only the organisms of the database can be found. The script downloads it once and keeps it for the next runs.",
    default: "viruses",
  },
  "kaiju_db",
  [{ value: "viruses", label: "Viruses (0.9 GB)", name: "kaiju_viruses_20260918", get: `download ${KAIJU}/kaiju_db_viruses_2026-09-18.tgz` }],
  "My own, in the folder kaiju_db",
);

export const SYLPH_DATABASE = database(
  {
    id: "sylphDatabase",
    label: "sylph database",
    help: "Only the genomes of the database can be found. The script downloads it once and keeps it for the next runs.",
    default: "bacteria",
  },
  "sylph_db",
  [
    { value: "bacteria", label: "Bacteria and archaea, GTDB r232 (5 GB)", name: "sylph_gtdb_r232_c1000", get: `download ${SYLPH}/gtdb-r232-c1000-dbv1.syldb` },
    { value: "viruses", label: "Viruses, RefSeq (25 MB)", name: "sylph_viral_refseq", get: `download ${SYLPH}/viral_refseq.syldb` },
  ],
  "My own .syldb files, in the folder sylph_db",
);

/** Shared: BLAST+ and DIAMOND read the same database, and a pipeline usually searches one. */
export const PROTEIN_DATABASE = database(
  {
    id: "proteinDatabase",
    label: "Protein database",
    help: "The proteins to compare yours with. Only what the database holds can be found.",
    shared: true,
    default: "swissprot",
  },
  "protein_db",
  [
    {
      value: "swissprot",
      label: "Swiss-Prot, the reviewed proteins of UniProt (0.6 GB)",
      name: "blast_swissprot",
      get: "blast_database swissprot",
    },
    { value: "nr", label: "nr, every known protein of the NCBI (over 500 GB, several hours)", name: "blast_nr", get: "blast_database nr" },
  ],
  { label: "The proteins of my own file", build: "mkdir -p protein_db && makeblastdb -in {ref} -dbtype prot -out protein_db/db && echo db > protein_db/name.txt" },
);

/** The three sets come in one archive: it is downloaded once, and the setting picks the file to read. */
export const RRNA_DATABASE_DOWNLOAD = `get_database sortmerna_4.3 rrna_db download ${SORTMERNA}/database.tar.gz`;

export const RRNA_DATABASE: ToolSetting = {
  setting: {
    id: "rrnaDatabase",
    kind: "choice",
    label: "Ribosomal RNAs to recognise",
    help: "The quick set is enough for most samples. The sensitive set also finds the rRNA of distant organisms, and takes longer.",
    options: [
      { value: "fast", label: "Quick: the usual rRNAs" },
      { value: "default", label: "Standard, as in the SortMeRNA article" },
      { value: "sensitive", label: "Sensitive: distant organisms too" },
    ],
    default: "fast",
  },
  text: {
    fast: "rrna_db/smr_v4.3_fast_db.fasta",
    default: "rrna_db/smr_v4.3_default_db.fasta",
    sensitive: "rrna_db/smr_v4.3_sensitive_db.fasta",
  },
};

/** Nextclade keeps one dataset per virus: the reference, its genes and a tree of known clades. */
export const NEXTCLADE_DATASET = database(
  {
    id: "nextcladeDataset",
    label: "Virus",
    help: "Nextclade compares your sequences with the known clades of one virus. Pick the virus you sequenced.",
    default: "sars-cov-2",
  },
  "nextclade_db",
  [
    { value: "sars-cov-2", label: "SARS-CoV-2", name: "nextclade_sars-cov-2", get: "nextclade_dataset sars-cov-2" },
    { value: "flu-h3n2", label: "Influenza A H3N2, HA segment", name: "nextclade_flu_h3n2_ha", get: "nextclade_dataset flu_h3n2_ha" },
    { value: "flu-h1n1pdm", label: "Influenza A H1N1pdm, HA segment", name: "nextclade_flu_h1n1pdm_ha", get: "nextclade_dataset flu_h1n1pdm_ha" },
    { value: "rsv-a", label: "Respiratory syncytial virus A", name: "nextclade_rsv_a", get: "nextclade_dataset rsv_a" },
    { value: "mpox", label: "Mpox, every clade", name: "nextclade_mpox", get: "nextclade_dataset nextstrain/mpox/all-clades" },
    { value: "measles", label: "Measles, whole genome", name: "nextclade_measles", get: "nextclade_dataset measles" },
  ],
  "My own dataset, in the folder nextclade_db",
);

/** The gene sets that ABRicate ships with: no download, and each one answers a different question. */
export const ABRICATE_DATABASE: ToolSetting = {
  setting: {
    id: "abricateDatabase",
    kind: "choice",
    label: "Genes to look for",
    help: "ABRicate comes with these sets. NCBI and CARD are the usual choices for resistance, VFDB for virulence.",
    options: [
      { value: "ncbi", label: "Resistance genes, NCBI AMRFinder" },
      { value: "card", label: "Resistance genes, CARD" },
      { value: "resfinder", label: "Resistance genes, ResFinder" },
      { value: "argannot", label: "Resistance genes, ARG-ANNOT" },
      { value: "megares", label: "Resistance genes, MEGARes" },
      { value: "vfdb", label: "Virulence factors, VFDB" },
      { value: "ecoli_vf", label: "Virulence factors of E. coli" },
      { value: "plasmidfinder", label: "Plasmid replicons, PlasmidFinder" },
    ],
    default: "ncbi",
  },
  text: "--db {value}",
};

/** staramr also reads the mutations of the chromosome, but only for the species it knows. */
export const POINTFINDER_ORGANISM: ToolSetting = {
  setting: {
    id: "pointfinderOrganism",
    kind: "choice",
    label: "Species, for the mutations of the chromosome",
    help: "A resistance can come from a mutation of the bacterium's own genes, not from a gene it picked up. staramr reads those for these species only.",
    options: [
      { value: "", label: "Do not look at them" },
      { value: "salmonella", label: "Salmonella" },
      { value: "escherichia_coli", label: "Escherichia coli" },
      { value: "campylobacter", label: "Campylobacter" },
      { value: "helicobacter_pylori", label: "Helicobacter pylori" },
      { value: "enterococcus_faecalis", label: "Enterococcus faecalis" },
      { value: "enterococcus_faecium", label: "Enterococcus faecium" },
    ],
    default: "",
  },
  text: "--pointfinder-organism {value}",
};

export const CELLTYPIST_MODEL = database(
  {
    id: "celltypistModel",
    label: "Known cell types",
    help: "Only the types of the model can be named, and these three know human cells. For another tissue or for mouse, take one of the other models of celltypist.org as your own.",
    default: "immune",
  },
  "celltypist_model",
  [
    { value: "immune", label: "Human immune cells, 32 broad types", name: "celltypist_Immune_All_High_v2", get: `download ${CELLTYPIST}/Pan_Immune_CellTypist/v2/Immune_All_High.pkl` },
    { value: "immune-fine", label: "Human immune cells, 98 detailed types", name: "celltypist_Immune_All_Low_v2", get: `download ${CELLTYPIST}/Pan_Immune_CellTypist/v2/Immune_All_Low.pkl` },
    { value: "blood", label: "Human blood, 51 types", name: "celltypist_Healthy_COVID19_PBMC_v1", get: `download ${CELLTYPIST}/COVID19_PBMC_Haniffa/v1/Healthy_COVID19_PBMC.pkl` },
  ],
  "My own, one .pkl file in the folder celltypist_model",
);
