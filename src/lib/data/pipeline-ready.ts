/**
 * Tools that earned the "Pipeline-ready" badge: we ran them ourselves, in the builder's pipeline,
 * and checked the result. Add an id only after a successful run, with its date.
 */
export const PIPELINE_READY: Record<string, { testedOn: string; version: string }> = {
  // "Bacterial genome assembly and annotation" on E. coli K-12 reads (DRR171216), compared with NC_000913.3.
  fastp: { testedOn: "2026-12-23", version: "1.4.0" },
  spades: { testedOn: "2026-12-23", version: "4.3.0" },
  prokka: { testedOn: "2026-12-23", version: "1.15.6" },
};

export function isPipelineReady(id: string): boolean {
  return Object.hasOwn(PIPELINE_READY, id);
}
