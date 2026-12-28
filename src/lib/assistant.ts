import { getTemplate, templates } from "./catalog";
import { pipelineInfo, pipelineTopics } from "./data/pipeline-topics";
import type { PipelineTemplate, TemplateBranch, TemplateLine } from "./types";

/**
 * From a sentence to a ready-made pipeline, without any AI: the words are compared with the questions that the
 * pipelines answer. It runs in the browser, so the sentence is not sent anywhere. English and French words are known.
 */

export type Reads = "short" | "long";

export type Answer =
  /** The closest pipeline first, then others that could fit. */
  | { kind: "found"; id: string; others: string[] }
  /** One protein sequence: what to know about it is a list to tick. */
  | { kind: "protein"; keys: string[] }
  /** The tools depend on the kind of reads. */
  | { kind: "reads" }
  /** Nothing in the catalog does this. */
  | { kind: "none" }
  /** Not enough to choose. */
  | { kind: "unsure" };

/** Lower case, without accents. */
const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");

export const mentionsPatients = (sentence: string) => /\bpatient(e?s)?\b/.test(plain(sentence));

// ---- One protein sequence

export interface ProteinQuestion {
  key: string;
  label: string;
  asks: RegExp;
  branch: TemplateBranch & { name: string };
}

const WHAT_IT_DOES = /what (it|they) (does|do|is|are)|function|famil|role|fonction|a quoi (il|elle|ca) sert/;

export const proteinQuestions: ProteinQuestion[] = [
  { key: "similar", label: "Which known proteins look like it", asks: new RegExp(`similar|homolog|look like|known|identif|ressembl|${WHAT_IT_DOES.source}`), branch: { name: "Similar proteins", steps: ["diamond"] } },
  { key: "domains", label: "Which protein domains it carries", asks: new RegExp(`domain|motif|${WHAT_IT_DOES.source}`), branch: { name: "Domains", steps: ["hmmer"] } },
  { key: "shape", label: "Its 3D shape", asks: /\b3 ?d\b|structur|shape|fold|forme|repli/, branch: { name: "3D shape", steps: ["alphafold"] } },
  { key: "secondary", label: "Which parts are helices or strands", asks: /heli|strand|secondary|secondaire|feuillet/, branch: { name: "Helices and strands", steps: ["psipred"] } },
];

/** One branch per question, or a plain pipeline for a single one. */
export function proteinPipeline(keys: string[]): PipelineTemplate | null {
  const asked = proteinQuestions.filter((q) => keys.includes(q.key));
  if (!asked.length) return null;
  const line: TemplateLine = asked.length === 1 ? { steps: asked[0].branch.steps } : { steps: [], branches: asked.map((q) => q.branch) };
  return {
    id: "protein-sequence",
    name: asked.length === 1 ? `Protein sequence: ${asked[0].branch.name.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}` : "What a protein sequence tells",
    dataType: "Proteins",
    summary: "",
    input: "fasta",
    ...line,
  };
}

// ---- The usual questions

const CHANGE = /chang|differ|vari(e|ent)\b|compar|treat|trait|condition|versus|\bvs\b|\bbetween\b|\bentre\b|more or less|\b(up|down).?regulated|surexprim|sousexprim/;
const LONG = /long.?reads?|nanopore|\bont\b|minion|promethion|pacbio|hifi|lectures? longues?/;
const SHORT = /short.?reads?|illumina|novaseq|miseq|nextseq|hiseq|lectures? courtes?/;

interface Rule {
  when: RegExp;
  /** The first of these whose test passes gives the pipeline. Without a test, it always does. */
  then: { if?: RegExp; id: string | Record<Reads, string> }[];
}

/** Several questions at once: a pipeline in branches answers them. */
const COMPLETE = /\bcomplete\b|\bfull\b|everything|all in one|at once|tout en un|\bcomplet\b|d.un coup|\bbranch/;

/** From the most precise question to the widest. */
const RULES: Rule[] = [
  { when: /splic|epissage|\bexons?\b|isoform/, then: [{ id: "rnaseq-splicing" }] },
  {
    when: /single.?cell|scrna|\b10x\b|cellules? uniques?|(types?|groups?|clusters?|kinds?) of (\w+ )?cells|cell types?|types? (de )?cellul/,
    then: [{ if: COMPLETE, id: "single-cell-complete" }, { if: /seurat/, id: "single-cell-seurat" }, { if: /\btypes?\b|\bkinds?\b|\bname\b|annotat/, id: "single-cell-types" }, { id: "single-cell-groups" }],
  },
  {
    when: /chip.?seq|atac|\bbinds?\b|\bbinding\b|\bbound\b|transcription factor|histone|\bpeaks?\b|facteurs? de transcription|se fixe|fixation/,
    then: [
      { if: COMPLETE, id: "chipseq-complete" },
      { if: /heat.?map/, id: "chipseq-heatmap" },
      { if: /profile|average|around (the )?(genes|start)/, id: "chipseq-profile" },
      { if: /track|coverage|browser|bigwig|couverture/, id: "chip-coverage" },
      { if: CHANGE, id: "chipseq-differential" },
      { if: /near|which genes|closest|nearest|pres de|quels genes/, id: "chipseq-peak-genes" },
      { id: "chip-peaks" },
    ],
  },
  {
    when: /proteom|mass.?spec|spectromet|mzml|thermo|maxquant|dia-?nn|fragpipe|phospho|kinase|\btmt\b|label.?free|\bproteins? (that|which) (change|differ)|proteins? (abundance|levels?)|prote(in|ine)s?.*(chang|differ|quantif|abond)/,
    then: [
      { if: /phospho|kinase/, id: "proteomics-phospho" },
      { if: /\btmt\b/, id: "proteomics-tmt" },
      { if: /maxquant|dia-?nn|fragpipe|report\b|rapport/, id: "proteomics-report" },
      { if: /\bdia\b.*(with|from|avec) (a |an |my |une |ma )?(spectral )?(library|bibliotheque)/, id: "proteomics-dia-library" },
      { if: /(build|make|create|creer).*(library|bibliotheque)/, id: "proteomics-make-library" },
      { if: /\bdia\b/, id: "proteomics-dia" },
      { if: /volcano/, id: "proteomics-volcano" },
      { if: /mzml/, id: "proteomics-comet" },
      { id: "proteomics-label-free" },
    ],
  },
  // The genomes of a whole community, not of one bacterium.
  { when: /\bmags?\b|\bbinning\b|das.?tool|(metagenom|microbiom|communit|communaut|soil|gut|water|stool).*\b(genomes|bins)\b|\b(genomes|bins)\b.*(metagenom|microbiom|communit|communaut|soil|gut|water|stool)/, then: [{ id: "metagenome-genomes" }] },
  { when: /antibio|antimicrob|\bamr\b|resistan/, then: [{ id: "resistance-genes" }] },
  { when: /tree|phylogen|arbre|evolutionary|common ancestor/, then: [
      { if: /genomes/, id: "genome-tree-figure" },
      { if: /join|concaten/, id: "joined-genes-tree" },
      { if: /species|especes|many genes|several genes/, id: "species-tree" },
      { id: "protein-phylogeny" },
    ] },
  { when: /pan.?genome|core genes|genes?.*(shared|common|commun|partag).*(strains?|souches?)/, then: [{ id: "pangenome" }] },
  { when: /ortholog|genes?.*(shared|common|commun|partag).*(species|especes)/, then: [{ id: "shared-genes" }] },
  { when: /copy.?number|\bcnvs?\b|duplicated (and|or) lost|nombre de copies|amplifi/, then: [{ id: "copy-number" }] },
  {
    when: /structural|rearrang|translocation|inversion|(large|big) (deletion|insertion|change|variant)|breakpoint|rearrangement/,
    then: [{ if: /breakpoint|exact/, id: "structural-variants-breakends" }, { id: { short: "structural-variants-short", long: "structural-variants" } }],
  },
  {
    when: /mutation|mutat|mutes?\b|variants?\b|\bsnps?\b|\bindels?\b|polymorph|differs? from (a |the |my )?reference/,
    then: [{ if: /(virus|viral).*host|host.*(virus|viral)/, id: "viral-diversity" }, { if: /virus|viral|quasispecies/, id: "viral-quasispecies" }, { if: COMPLETE, id: { short: "germline-all-variants", long: "long-read-all-variants" } }, { id: { short: "germline-variants", long: "long-read-snps" } }],
  },
  {
    when: /assembl|de novo|rebuild|reconstru|reconstitu/,
    then: [{ if: /close (genome|relative|reference)|scaffold|order/, id: "assembly-scaffolds" }, { if: /fast|quick|rapid/, id: "long-read-assembly-fast" }, { id: { short: "bacterial-assembly", long: "long-read-assembly" } }],
  },
  {
    when: /metagenom|microb|\b(bacteria|species|organisms?|fungi)\b.*\b(in|of|from|between)\b|\bin (my |the )?(soil|gut|water|stool)|bacteries|quelles especes|\b16s\b/,
    then: [{ if: COMPLETE, id: "metagenome-complete" }, { if: CHANGE, id: "metagenome-differential" }, { id: "metagenome-profile" }],
  },
  {
    when: /\brna\b|rna.?seq|\barn\b|express|transcript|\bgenes?\b.*(chang|differ|condition|treat|trait|volcano|heat.?map|pathway)|(chang|differ).*\bgenes?\b/,
    then: [
      { if: COMPLETE, id: "rnaseq-complete" },
      { if: /over.?represent|enrich|surrepresent/, id: "rnaseq-enrichment" },
      { if: /pathways?|voies?\b/, id: "rnaseq-pathways" },
      { if: /ontology|\bgo terms?\b|functions?\b|fonctions?\b/, id: "rnaseq-functions" },
      { if: /volcano/, id: "rnaseq-volcano" },
      { if: /heat.?map/, id: "rnaseq-heatmap" },
      { if: /\bpca\b|map of the samples|samples? (group|cluster)/, id: "rnaseq-pca" },
      { if: /batch|hidden|confound|\blot\b/, id: "rnaseq-hidden-factors" },
      { if: /edger/, id: "rnaseq-edger" },
      { if: /salmon.*gene/, id: "rnaseq-salmon-genes" },
      { if: /salmon|each transcript|transcripts? (abundance|level|quantif)/, id: "rnaseq-salmon" },
      { id: "rnaseq-counts" },
    ],
  },
  { when: /(protein|peptide|proteine).*(\b3 ?d\b|structur|shape|fold|forme)|(\b3 ?d\b|structur|shape|fold|forme).*(protein|peptide)/, then: [{ id: "structure-prediction" }] },
];

/** Data that no tool of the catalog reads. */
const NOT_READ = /microscop|\bimages?\b|\bphotos?\b|\bpictures?\b|cytomet|western.?blot|\bmri\b|\birm\b|x-?ray|\bqpcr\b|docking|ligand|\bdrugs?\b.*\bbind/;

// ---- Every other sentence: the words of the pipelines

const COMMON = new Set(
  "a an the and or of in on to my me is are be it its do does with from for by at that this which what want would like know have has how find look see get their there them they you your can analyse analyze analysis data sample file using use need all some more than two one between then each same give run reads read".split(" "),
);
const wordsOf = (s: string) => [
  ...new Set(
    plain(s)
      .split(/[^a-z0-9]+/)
      .map((w) => w.replace(/ies$/, "y").replace(/(?<=..[^s])s$/, ""))
      .filter((w) => w.length > 2 && !COMMON.has(w)),
  ),
];

const branchNamesOf = (line: TemplateLine): string[] => (line.branches ?? []).flatMap((b) => [b.name ?? "", ...branchNamesOf(b)]);

const index = templates.map((t) => {
  const info = pipelineInfo[t.id];
  const topic = pipelineTopics.find((x) => x.id === info?.topic);
  return { id: t.id, name: wordsOf(t.name), all: wordsOf([t.name, t.summary, info?.youGet, topic?.name, topic?.summary, ...branchNamesOf(t)].join(" ")) };
});
const rarity = (word: string) => Math.log(1 + index.length / index.filter((d) => d.all.includes(word)).length);

function search(sentence: string): string[] {
  const words = wordsOf(sentence);
  return index
    .map((d) => {
      const hits = words.filter((w) => d.all.includes(w));
      return { id: d.id, hits: hits.length, score: hits.reduce((sum, w) => sum + rarity(w) * (d.name.includes(w) ? 1.6 : 1), 0) };
    })
    .filter((d) => d.hits >= 2 && d.score > 4.5)
    .sort((a, b) => b.score - a.score)
    .map((d) => d.id);
}

/** Pipelines on the same subject, those that share the most words with the sentence first. */
function othersThan(id: string, sentence: string): string[] {
  const same = templates.filter((t) => pipelineInfo[t.id]?.topic === pipelineInfo[id]?.topic).map((t) => t.id);
  return [...new Set([...search(sentence).filter((x) => same.includes(x)), ...same])].filter((x) => x !== id).slice(0, 3);
}

/** `reads` is the answer to the question about them, when it was asked. */
export function answer(sentence: string, reads?: Reads): Answer {
  const text = plain(sentence);
  if (NOT_READ.test(text)) return { kind: "none" };
  // The longest one: the name of a pipeline can start like another.
  const [named] = templates.filter((t) => text.includes(plain(t.name))).sort((a, b) => b.name.length - a.name.length);
  if (named) return { kind: "found", id: named.id, others: othersThan(named.id, sentence) };

  // One sequence to describe. Several sequences, spectra or samples are other questions.
  if (/\b(peptide|protein|proteine|amino.?acid|acides? amines?)\b/.test(text) && /\bsequence\b/.test(text) && !/spectr|mzml|proteom|tree|arbre|phylogen/.test(text)) {
    const keys = proteinQuestions.filter((q) => q.asks.test(text)).map((q) => q.key);
    return { kind: "protein", keys: keys.length ? keys : ["similar", "domains"] };
  }

  const known = reads ?? (LONG.test(text) ? "long" : SHORT.test(text) ? "short" : undefined);
  for (const rule of RULES) {
    if (!rule.when.test(text)) continue;
    const choice = rule.then.find((c) => !c.if || c.if.test(text));
    if (!choice) continue;
    if (typeof choice.id !== "string" && !known) return { kind: "reads" };
    const id = typeof choice.id === "string" ? choice.id : choice.id[known!];
    if (getTemplate(id)) return { kind: "found", id, others: othersThan(id, sentence) };
  }

  const [id, ...others] = search(sentence);
  return id ? { kind: "found", id, others: others.slice(0, 3) } : { kind: "unsure" };
}
