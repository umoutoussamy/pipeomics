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
