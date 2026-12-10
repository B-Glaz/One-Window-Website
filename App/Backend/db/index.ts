import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";
export async function getDb() {
  let env: {
    DB?: D1Database;
  };
  try {
    // Vite/Rolldown must leave this platform-only module untouched; Cloudflare
    // provides it when the Worker executes.
    const workersSpecifier = "cloudflare:" + "workers";
    ({ env } = await import(workersSpecifier));
  } catch {
    throw new Error("Cloudflare D1 is unavailable in this runtime.");
  }
  if (!env.DB) {
    throw new Error(
      "Cloudflare D1 binding `DB` is unavailable. Set the `d1` field in .openai/hosting.json to `DB` or let your control plane inject the real binding values before using the database.",
    );
  }
  return drizzle(env.DB, {
    schema,
  });
}
