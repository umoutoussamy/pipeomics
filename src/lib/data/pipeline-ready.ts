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
};

export function isPipelineReady(id: string): boolean {
  return Object.hasOwn(PIPELINE_READY, id);
}
