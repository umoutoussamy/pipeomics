/**
 * Tools that earned the "Pipeline-ready" badge: we ran them ourselves, in the builder's pipeline,
 * and checked the result. Add an id only after a successful run, with its date.
 * Empty for now: no tool has been run yet, not even the ones already offered in the builder.
 */
export const PIPELINE_READY: Record<string, { testedOn: string; version: string }> = {};

export function isPipelineReady(id: string): boolean {
  return Object.hasOwn(PIPELINE_READY, id);
}
