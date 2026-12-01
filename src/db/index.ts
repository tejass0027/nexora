import "server-only";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { drizzle as drizzlePg } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

/**
 * Database connection.
 *
 * - With DATABASE_URL set (Railway, or your .env.local): real PostgreSQL.
 * - Without it, in development only: an embedded PostgreSQL (PGlite) stored in
 *   `.data/pglite`, migrated automatically — so the site runs out of the box.
 */

type PgDb = ReturnType<typeof drizzlePg<typeof schema>>;

const globalForDb = globalThis as unknown as { nexoraDb?: Promise<PgDb> };

async function connect(): Promise<PgDb> {
  const url = process.env.DATABASE_URL;

  if (url) {
    const client = postgres(url, {
      max: 5,
      // Railway's public proxy speaks TLS with a self-signed certificate.
      ssl: url.includes(".rlwy.net") ? "require" : false,
      idle_timeout: 20,
    });
    return drizzlePg(client, { schema });
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("DATABASE_URL is not set. Add it to the environment before starting the site.");
  }

  // Development fallback. Same Postgres dialect, so the same queries work.
  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle: drizzlePglite } = await import("drizzle-orm/pglite");
  const { migrate } = await import("drizzle-orm/pglite/migrator");

  const dataDir = path.join(process.cwd(), ".data", "pglite");
  await mkdir(dataDir, { recursive: true });
  const client = new PGlite(dataDir);
  const db = drizzlePglite(client, { schema });
  await migrate(db, { migrationsFolder: path.join(process.cwd(), "drizzle") });
  console.info("[db] DATABASE_URL not set - using local embedded database in .data/pglite");
  // Both drivers share Drizzle's Postgres query API.
  return db as unknown as PgDb;
}

/** Shared connection, reused across requests and hot reloads. */
export function getDb() {
  globalForDb.nexoraDb ??= connect().catch((error) => {
    globalForDb.nexoraDb = undefined;
    throw error;
  });
  return globalForDb.nexoraDb;
}

export { schema };
