import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { ACCOUNTS_ENABLED } from "../auth-config";
import { getTool } from "../catalog";
import { HAND_CHECKED_FIELDS, IMPORTED_FIELDS, type Correction, type CorrectionField } from "../corrections";
import { getRecord, type CatalogRecord, type MissingField } from "../full-catalog";
import type { Tool } from "../types";
import { query, transaction } from "./db";

export const correctionTag = (toolId: string) => `correction:${toolId}`;

/** Correction made by a moderator, kept in the cache until somebody changes it. */
export async function getCorrection(toolId: string): Promise<Correction | null> {
  "use cache";
  // Tags are limited to 256 characters, and a few ids are long names.
  cacheTag(correctionTag(toolId.slice(0, 200)));
  if (!ACCOUNTS_ENABLED) {
    cacheLife("max");
    return null;
  }
  try {
    const fields = await readCorrection(toolId);
    cacheLife("max");
    return fields;
  } catch (e) {
    // The page still shows the catalog, and asks again soon.
    console.error("Corrections are unavailable:", e);
    cacheLife("minutes");
    return null;
  }
}

/** Straight from the database, for the edit form. */
export async function readCorrection(toolId: string): Promise<Correction | null> {
  const [row] = await query<{ fields: Correction }>("select fields from tool_corrections where tool_id = $1", [toolId]);
  return row?.fields ?? null;
}

export function correctTool(tool: Tool, c: Correction | null): Tool {
  return c ? { ...tool, description: c.description ?? tool.description, homepage: c.homepage ?? tool.homepage, license: c.license ?? tool.license } : tool;
}

export function correctRecord(r: CatalogRecord, c: Correction | null): CatalogRecord {
  if (!c) return r;
  const now: Partial<Record<MissingField, boolean>> = { install: !!c.conda, license: !!c.license, input: !!c.inputs, output: !!c.outputs };
  // A corrected value no longer comes from the official page we cite.
  const sources = Object.fromEntries(Object.entries(r.sources ?? {}).filter(([field]) => !now[field as MissingField]));
  return {
    ...r,
    ...c,
    licenseNote: c.license ? undefined : r.licenseNote,
    condaForge: c.conda ? undefined : r.condaForge,
    sources,
    missing: r.missing?.filter((m) => !now[m]),
  };
}

/** What the catalog says before any correction, and the fields that can be corrected. */
export function editableTool(id: string): { name: string; original: Correction; allowed: CorrectionField[] } | null {
  const tool = getTool(id);
  if (tool) return { name: tool.name, original: tool, allowed: HAND_CHECKED_FIELDS };
  const record = getRecord(id);
  return record ? { name: record.name, original: record, allowed: IMPORTED_FIELDS } : null;
}

/** Saves the correction, or removes it when nothing differs from the catalog any more. The staff log gets both versions. */
export async function writeCorrection(actorId: string, toolId: string, fields: Correction): Promise<void> {
  await transaction(async (q) => {
    const [before] = await q<{ fields: Correction }>("select fields from tool_corrections where tool_id = $1 for update", [toolId]);
    const empty = Object.keys(fields).length === 0;
    if (empty && !before) return;
    if (empty) await q("delete from tool_corrections where tool_id = $1", [toolId]);
    else {
      await q(
        `insert into tool_corrections (tool_id, fields, updated_by) values ($1, $2, $3)
         on conflict (tool_id) do update set fields = excluded.fields, updated_by = excluded.updated_by, updated_at = now()`,
        [toolId, JSON.stringify(fields), actorId],
      );
    }
    await q("insert into staff_log (actor_id, action, target, details) values ($1, $2, $3, $4)", [
      actorId,
      empty ? "correction_removed" : "tool_corrected",
      toolId,
      JSON.stringify({ before: before?.fields ?? null, after: empty ? null : fields }),
    ]);
  });
}
