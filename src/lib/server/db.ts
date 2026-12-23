import "server-only";
import { Pool, type QueryResultRow } from "pg";

let pool: Pool | undefined;

/** Created on first use, so the site builds and runs without a database. */
export function getPool(): Pool {
  if (!pool) {
    pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5, connectionTimeoutMillis: 8000, idleTimeoutMillis: 10_000 });
    // An idle connection closed by the server must not stop the process.
    pool.on("error", (e) => console.error("Database connection lost:", e.message));
  }
  return pool;
}

export async function query<T extends QueryResultRow>(text: string, values: unknown[] = []): Promise<T[]> {
  return (await getPool().query<T>(text, values)).rows;
}

/** Runs several statements together: all of them are kept, or none. */
export async function transaction<R>(run: (q: typeof query) => Promise<R>): Promise<R> {
  const client = await getPool().connect();
  let broken = false;
  try {
    await client.query("begin");
    const result = await run(async (text, values = []) => (await client.query(text, values)).rows as never);
    await client.query("commit");
    return result;
  } catch (e) {
    await client.query("rollback").catch(() => {
      broken = true;
    });
    throw e;
  } finally {
    client.release(broken);
  }
}
