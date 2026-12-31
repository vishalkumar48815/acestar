import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

/**
 * Postgres connection (postgres.js + Drizzle).
 *
 * Works with a local Postgres in development and Neon (or any Postgres) in production.
 * On Vercel use Neon's *pooled* connection string (host contains "-pooler"); `prepare: false`
 * keeps postgres.js compatible with transaction-mode poolers such as PgBouncer.
 */
const url = process.env.DATABASE_URL;

/** False until DATABASE_URL is set: the public site then falls back to the JSON files in src/data. */
export const hasDatabase = Boolean(url);

function createClient(connectionString: string) {
  return postgres(connectionString, {
    max: process.env.NODE_ENV === "production" ? 5 : 3,
    idle_timeout: 20,
    connect_timeout: 10,
    prepare: false,
  });
}

const wrap = (client: postgres.Sql) => drizzle(client, { schema, casing: "snake_case" });

export type Database = ReturnType<typeof wrap>;

/*
 * The connection pool is shared for the life of the server process (and survives hot reloads in
 * dev, so edits don't open new connections). The Drizzle wrapper is rebuilt whenever this module
 * reloads: it caches table and column names, so after a schema change a kept wrapper would still
 * use the old columns ("Cannot read properties of undefined (reading 'replace')").
 */
const globalForDb = globalThis as unknown as { acestarSql?: postgres.Sql };
let db: Database | undefined;

export function getDb(): Database {
  if (!url) throw new Error("DATABASE_URL is not set. See docs/BACKEND.md → Local setup.");
  return (db ??= wrap((globalForDb.acestarSql ??= createClient(url))));
}

export { schema };
