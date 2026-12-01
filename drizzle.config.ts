import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({ path: ".env.local" });

let url = process.env.DATABASE_URL ?? "";
// Railway's public proxy uses TLS.
if (url.includes(".rlwy.net") && !url.includes("sslmode=")) {
  url += (url.includes("?") ? "&" : "?") + "sslmode=require";
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url },
  strict: true,
});
