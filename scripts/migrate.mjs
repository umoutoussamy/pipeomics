// Applies the files of db/migrations that the database does not have yet: npm run db:migrate
import { readdir, readFile } from "node:fs/promises";
import pg from "pg";

const dir = new URL("../db/migrations/", import.meta.url);
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
await client.connect();
try {
  await client.query("create table if not exists migrations (name text primary key, applied_at timestamptz not null default now())");
  const done = new Set((await client.query("select name from migrations")).rows.map((r) => r.name));
  for (const name of (await readdir(dir)).filter((f) => f.endsWith(".sql") && !done.has(f)).sort()) {
    await client.query("begin");
    await client.query(await readFile(new URL(name, dir), "utf8"));
    await client.query("insert into migrations (name) values ($1)", [name]);
    await client.query("commit");
    console.log(`Applied ${name}`);
  }
} finally {
  await client.end();
}
