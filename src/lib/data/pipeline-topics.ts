/**
 * How the ready-made pipelines are sorted on /pipelines. Every new template needs an entry in
 * `pipelineInfo`: without one, it is listed under "Other analyses", with its output format only.
 */

export interface PipelineTopic {
  id: string;
  name: string;
  summary: string;
}

/** The research questions, in the order of the page. */
export const pipelineTopics: PipelineTopic[] = [
  { id: "expression", name: "Gene expression (RNA-seq)", summary: "Which genes change, by how much, and what they do." },
  { id: "single-cell", name: "Single cells", summary: "Which cells are in a sample, and what marks them." },
  { id: "variants", name: "Genetic variants", summary: "What differs from a reference genome." },
  { id: "binding", name: "DNA binding (ChIP-seq)", summary: "Where a protein binds, and near which genes." },
  { id: "proteomics", name: "Proteomics", summary: "Which proteins are present, and which ones change." },
  { id: "assembly", name: "Genome assembly", summary: "Rebuild a genome from reads." },
  { id: "annotation", name: "Genes and functions", summary: "What a genome, a transcript, an RNA or a protein contains." },
  { id: "microbes", name: "Microbial communities", summary: "Who is in a sample, and with which genes." },
  { id: "evolution", name: "Evolution and comparison", summary: "How sequences, genes or genomes are related." },
  { id: "structure", name: "Protein structure", summary: "The 3D shape of a protein." },
];

export const OTHER_TOPIC: PipelineTopic = { id: "other", name: "Other analyses", summary: "Pipelines that fit none of the topics above." };

export const resultKinds = {
  table: "Table",
  figure: "Figure",
  variants: "Variants",
  regions: "Regions or signal along the genome",
  genome: "Genome",
  tree: "Tree",
  structure: "3D structure",
};

export type ResultKind = keyof typeof resultKinds;

/** What a starting format is, for people who know their experiment better than their files. */
export const startingData: Record<string, string> = {
  fastq: "Raw reads (FASTQ)",
  "cell-reads": "Single-cell reads",
  fasta: "Sequences (FASTA)",
  vcf: "Variants (VCF)",
  pdb: "Protein structures (PDB)",
  "thermo-raw": "Mass spectrometry (Thermo RAW)",
  mzml: "Mass spectrometry (mzML)",
  "quant-report": "Proteomics report (MaxQuant, DIA-NN, FragPipe)",
};

export interface PipelineInfo {
  topic: string;
  result: ResultKind;
  /** What the person has at the end, after "You get:". */
  youGet: string;
  /** Needs samples from two conditions. */
  twoConditions?: boolean;
}

/** Template id → its place on the page. Within a topic, the order here is the order of the page. */
export const pipelineInfo: Record<string, PipelineInfo> = {
  // Gene expression (RNA-seq)
  "rnaseq-complete": { topic: "expression", result: "table", youGet: "genes, pathways, volcano plot, heat map and map of the samples", twoConditions: true },
  "rnaseq-genes-splicing": { topic: "expression", result: "table", youGet: "genes that change, exons used differently and a browser track", twoConditions: true },
  "rnaseq-three-tests": { topic: "expression", result: "table", youGet: "genes that change, by three methods", twoConditions: true },
  "rnaseq-counts": { topic: "expression", result: "table", youGet: "genes that change", twoConditions: true },
  "rnaseq-edger": { topic: "expression", result: "table", youGet: "genes that change", twoConditions: true },
  "rnaseq-hidden-factors": { topic: "expression", result: "table", youGet: "genes that change, corrected", twoConditions: true },
  "rnaseq-salmon": { topic: "expression", result: "table", youGet: "abundance of each transcript" },
  "rnaseq-salmon-genes": { topic: "expression", result: "table", youGet: "genes that change", twoConditions: true },
  "rnaseq-gsnap": { topic: "expression", result: "table", youGet: "read counts per gene" },
  "rnaseq-splicing": { topic: "expression", result: "table", youGet: "exons kept or skipped", twoConditions: true },
  "rnaseq-functions": { topic: "expression", result: "table", youGet: "shared gene functions", twoConditions: true },
  "rnaseq-pathways": { topic: "expression", result: "table", youGet: "pathways that move together", twoConditions: true },
  "rnaseq-enrichment": { topic: "expression", result: "table", youGet: "over-represented pathways", twoConditions: true },
  "rnaseq-pca": { topic: "expression", result: "figure", youGet: "map of the samples", twoConditions: true },
  "rnaseq-heatmap": { topic: "expression", result: "figure", youGet: "heat map", twoConditions: true },
  "rnaseq-volcano": { topic: "expression", result: "figure", youGet: "volcano plot", twoConditions: true },
  // Single cells
  "single-cell-complete": { topic: "single-cell", result: "table", youGet: "groups of cells by two methods, and cell types" },
  "single-cell-groups": { topic: "single-cell", result: "table", youGet: "groups of cells and marker genes" },
  "single-cell-types": { topic: "single-cell", result: "table", youGet: "type of each cell" },
  "single-cell-seurat": { topic: "single-cell", result: "table", youGet: "groups of cells and marker genes" },
  // Genetic variants
  "germline-all-variants": { topic: "variants", result: "variants", youGet: "SNPs, indels, structural variants, copy number and depth" },
  "long-read-all-variants": { topic: "variants", result: "variants", youGet: "structural variants, single-base changes and depth" },
  "viral-diversity": { topic: "variants", result: "variants", youGet: "mutations of a viral population, by two callers" },
  "germline-variants": { topic: "variants", result: "variants", youGet: "annotated SNPs and indels" },
  "structural-variants-short": { topic: "variants", result: "variants", youGet: "large rearrangements" },
  "structural-variants": { topic: "variants", result: "variants", youGet: "large rearrangements" },
  "long-read-snps": { topic: "variants", result: "variants", youGet: "list of single-base changes" },
  "copy-number": { topic: "variants", result: "variants", youGet: "duplicated and lost regions" },
  "structural-variants-breakends": { topic: "variants", result: "variants", youGet: "exact breakpoints" },
  "viral-quasispecies": { topic: "variants", result: "variants", youGet: "rare mutations in a virus" },
  // DNA binding (ChIP-seq)
  "chipseq-complete": { topic: "binding", result: "regions", youGet: "peaks and their genes, signal around the genes, quality" },
  "chip-peaks": { topic: "binding", result: "regions", youGet: "regions where the protein binds" },
  "chipseq-peak-genes": { topic: "binding", result: "table", youGet: "peaks with their nearest gene" },
  "chipseq-differential": { topic: "binding", result: "regions", youGet: "regions that bind more or less", twoConditions: true },
  "chip-coverage": { topic: "binding", result: "regions", youGet: "track for a genome browser" },
  "chipseq-profile": { topic: "binding", result: "figure", youGet: "average profile around genes" },
  "chipseq-heatmap": { topic: "binding", result: "figure", youGet: "signal, one line per gene" },
  // Proteomics
  "proteomics-two-tests": { topic: "proteomics", result: "figure", youGet: "volcano plots by two methods", twoConditions: true },
  "proteomics-label-free": { topic: "proteomics", result: "table", youGet: "proteins that change", twoConditions: true },
  "proteomics-comet": { topic: "proteomics", result: "table", youGet: "proteins that change", twoConditions: true },
  "proteomics-rescored": { topic: "proteomics", result: "table", youGet: "proteins that change", twoConditions: true },
  "proteomics-volcano": { topic: "proteomics", result: "figure", youGet: "volcano plot", twoConditions: true },
  "proteomics-dia": { topic: "proteomics", result: "table", youGet: "proteins that change", twoConditions: true },
  "proteomics-dia-library": { topic: "proteomics", result: "table", youGet: "proteins that change", twoConditions: true },
  "proteomics-make-library": { topic: "proteomics", result: "table", youGet: "spectral library for DIA", twoConditions: true },
  "proteomics-tmt": { topic: "proteomics", result: "table", youGet: "proteins that change", twoConditions: true },
  "proteomics-phospho": { topic: "proteomics", result: "table", youGet: "kinases more or less active", twoConditions: true },
  "proteomics-report": { topic: "proteomics", result: "table", youGet: "proteins that change", twoConditions: true },
  // Genome assembly
  "bacterial-isolate": { topic: "assembly", result: "genome", youGet: "genome with its genes, type, resistance and plasmids" },
  "bacterial-assembly": { topic: "assembly", result: "genome", youGet: "assembled and annotated genome" },
  "long-read-assembly": { topic: "assembly", result: "genome", youGet: "complete, annotated genome" },
  "assembly-scaffolds": { topic: "assembly", result: "genome", youGet: "assembly ordered along a close genome" },
  "pangenome": { topic: "assembly", result: "table", youGet: "genes shared by the strains" },
  "long-read-assembly-fast": { topic: "assembly", result: "genome", youGet: "assembled genome" },
  // Microbial communities
  "metagenome-complete": { topic: "microbes", result: "table", youGet: "species, their abundance, and resistance genes" },
  "metagenome-genomes": { topic: "microbes", result: "genome", youGet: "the genomes of the bacteria in the sample" },
  "metagenome-profile": { topic: "microbes", result: "table", youGet: "organisms in the sample" },
  "metagenome-differential": { topic: "microbes", result: "table", youGet: "species that change", twoConditions: true },
  "resistance-genes": { topic: "microbes", result: "table", youGet: "resistance genes found" },
  // Evolution and comparison
  "phylogeny-two-methods": { topic: "evolution", result: "tree", youGet: "two trees to compare" },
  "protein-phylogeny": { topic: "evolution", result: "tree", youGet: "tree of proteins" },
  "species-tree": { topic: "evolution", result: "tree", youGet: "tree of species" },
  "joined-genes-tree": { topic: "evolution", result: "tree", youGet: "tree of species" },
  "genome-tree": { topic: "evolution", result: "tree", youGet: "tree of genomes" },
  "genome-tree-figure": { topic: "evolution", result: "figure", youGet: "tree of genomes, drawn" },
  "shared-genes": { topic: "evolution", result: "table", youGet: "groups of shared genes" },
  // Protein structure
  "structure-prediction": { topic: "structure", result: "structure", youGet: "3D model" },
  // From the literature, several branches
  "metatranscriptome-complete": { topic: "microbes", result: "table", youGet: "active species and active genes" },
  "metagenome-proteins": { topic: "microbes", result: "table", youGet: "proteins, their closest relatives and domains" },
  "metagenome-eukaryotes": { topic: "microbes", result: "table", youGet: "proteins of the eukaryotes" },
  "mobile-elements": { topic: "annotation", result: "table", youGet: "plasmids, integrons, insertion sequences and resistance genes" },
  "genome-annotation-eukaryote": { topic: "annotation", result: "regions", youGet: "genes, transfer RNAs and repeats" },
  "population-structure": { topic: "evolution", result: "table", youGet: "ancestry shares of each person" },
  "atacseq-complete": { topic: "binding", result: "regions", youGet: "open regions, their genes and a heatmap" },
  "cut-and-run": { topic: "binding", result: "regions", youGet: "bound regions, their genes and a heatmap" },
  "transcriptome-without-genome": { topic: "annotation", result: "table", youGet: "transcripts, their proteins and domains" },
  "rna-family": { topic: "annotation", result: "table", youGet: "members of the family and conserved positions" },
  "protein-annotation-complete": { topic: "annotation", result: "table", youGet: "closest proteins, domains and coiled coils" },
  "structure-complete": { topic: "structure", result: "table", youGet: "similarity, superposition, helices and picture" },
  "mirna-differential": { topic: "expression", result: "table", youGet: "microRNAs that change and a heat map", twoConditions: true },
  "rna-methylation": { topic: "binding", result: "regions", youGet: "methylated sites of the RNA and a browser track" },
  "tumour-immunity": { topic: "expression", result: "table", youGet: "share of the immune cells and activity of the pathways" },
  "gwas-two-models": { topic: "evolution", result: "table", youGet: "variants linked to the trait, by two models" },
};
