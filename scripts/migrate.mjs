/**
 * Applies pending database migrations from ./drizzle.
 * Runs on Railway before each deploy (pre-deploy command), and locally with
 * `npm run db:migrate:prod` when DATABASE_URL points at a real database.
 */
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("[migrate] DATABASE_URL is not set.");
  process.exit(1);
}

const client = postgres(url, {
  max: 1,
  ssl: url.includes(".rlwy.net") ? "require" : false,
  onnotice: () => {},
});

try {
  await migrate(drizzle(client), { migrationsFolder: "drizzle" });
  console.log("[migrate] Database is up to date.");
} catch (error) {
  console.error("[migrate] Migration failed:", error);
  process.exitCode = 1;
} finally {
  await client.end();
}
