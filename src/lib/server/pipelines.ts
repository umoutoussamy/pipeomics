import "server-only";
import type { Pipeline } from "../pipeline";
import { parsePipeline } from "../pipeline";
import type { SavedPipeline } from "../storage";
import { query } from "./db";

const MAX_PER_USER = 500;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

interface Row {
  id: string;
  name: string;
  pipeline: unknown;
  updated_at: Date;
}

function toSaved(r: Row): SavedPipeline[] {
  const pipeline = parsePipeline(r.pipeline);
  return pipeline ? [{ id: r.id, name: r.name, savedAt: r.updated_at.toISOString(), pipeline }] : [];
}

export async function listPipelines(userId: string): Promise<SavedPipeline[]> {
  const rows = await query<Row>("select id, name, pipeline, updated_at from pipelines where user_id = $1 order by updated_at desc", [userId]);
  return rows.flatMap(toSaved);
}

export async function getPipeline(userId: string, id: string): Promise<SavedPipeline | undefined> {
  if (!UUID.test(id)) return undefined;
  const rows = await query<Row>("select id, name, pipeline, updated_at from pipelines where user_id = $1 and id = $2", [userId, id]);
  return rows.flatMap(toSaved)[0];
}

/** Updates the pipeline, or creates it when it has no id yet or no longer exists. Returns null when the account is full. */
export async function writePipeline(userId: string, id: string | null, name: string, pipeline: Pipeline): Promise<string | null> {
  const values = [userId, name, JSON.stringify(pipeline)];
  if (id && UUID.test(id)) {
    const [row] = await query<{ id: string }>("update pipelines set name = $2, pipeline = $3, updated_at = now() where user_id = $1 and id = $4 returning id", [...values, id]);
    if (row) return row.id;
  }
  const [row] = await query<{ id: string }>(
    `insert into pipelines (user_id, name, pipeline)
     select $1, $2, $3::jsonb where (select count(*) from pipelines where user_id = $1) < ${MAX_PER_USER} returning id`,
    values,
  );
  return row?.id ?? null;
}

export async function removePipeline(userId: string, id: string): Promise<void> {
  if (UUID.test(id)) await query("delete from pipelines where user_id = $1 and id = $2", [userId, id]);
}
