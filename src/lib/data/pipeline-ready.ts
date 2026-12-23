/**
 * Tools that earned the "Pipeline-ready" badge: we ran them ourselves, in the builder's pipeline,
 * and checked the result. Add an id only after a successful run, with its date.
 */
export const PIPELINE_READY: Record<string, { testedOn: string; version: string }> = {
  // "Bacterial genome assembly and annotation" on E. coli K-12 reads (DRR171216), compared with NC_000913.3.
  fastp: { testedOn: "2026-12-23", version: "1.4.0" },
  spades: { testedOn: "2026-12-23", version: "4.3.0" },
  prokka: { testedOn: "2026-12-23", version: "1.15.6" },
  // "Germline variant calling" on the same reads, against a genome where 400 known mutations were planted: all found.
  "bwa-mem2": { testedOn: "2026-12-23", version: "2.3" },
  samtools: { testedOn: "2026-12-23", version: "1.25" },
  "picard-markdup": { testedOn: "2026-12-23", version: "3.5.0" },
  "gatk-hc": { testedOn: "2026-12-23", version: "4.6.2.0" },
  snpeff: { testedOn: "2026-12-23", version: "5.4.0c" },
  // "Bulk RNA-seq differential expression" on yeast, 3 normal samples and 3 without the SFP1 gene (PRJNA488590).
  star: { testedOn: "2026-12-23", version: "2.7.10b" },
  featurecounts: { testedOn: "2026-12-23", version: "2.1.1" },
  deseq2: { testedOn: "2026-12-23", version: "1.50.2" },
  // DNA variants on the same reads and planted mutations, with two other tool chains: 397 to 400 of the 400 found.
  trimmomatic: { testedOn: "2026-12-23", version: "0.42" },
  bowtie2: { testedOn: "2026-12-23", version: "2.5.5" },
  minimap2: { testedOn: "2026-12-23", version: "2.31" },
  "bcftools-call": { testedOn: "2026-12-23", version: "1.25" },
  freebayes: { testedOn: "2026-12-23", version: "1.3.10" },
  bedtools: { testedOn: "2026-12-23", version: "2.31.1" },
  // Second assembly of the same reads: 98.6 % of the E. coli genome recovered.
  fastqc: { testedOn: "2026-12-23", version: "0.13.0" },
  megahit: { testedOn: "2026-12-23", version: "1.2.10" },
  seqkit: { testedOn: "2026-12-23", version: "2.14.0" },
  quast: { testedOn: "2026-12-23", version: "5.3.0" },
  multiqc: { testedOn: "2026-12-23", version: "1.35" },
  // Yeast RNA-seq without the GIR2 gene: both methods put GIR2 first.
  hisat2: { testedOn: "2026-12-23", version: "2.2.3" },
  salmon: { testedOn: "2026-12-23", version: "2.14.0" },
  // Yeast ChIP-seq of Reb1 (SRR26071359): the signal rises on the known Reb1 motif.
  bamcoverage: { testedOn: "2026-12-23", version: "4.1.0" },
  // Proteins: known E. coli / S. aureus counterparts, known Pfam families, vertebrate tree.
  blast: { testedOn: "2026-12-23", version: "2.17.0" },
  hmmer: { testedOn: "2026-12-23", version: "3.4" },
  clustalo: { testedOn: "2026-12-23", version: "1.2.4" },
  mafft: { testedOn: "2026-12-23", version: "7.526" },
  iqtree: { testedOn: "2026-12-23", version: "3.1.4" },
  // Mix of two bacteria in known proportions, with a small database made for the test.
  kraken2: { testedOn: "2026-12-23", version: "2.17.2" },
};

export function isPipelineReady(id: string): boolean {
  return Object.hasOwn(PIPELINE_READY, id);
}
