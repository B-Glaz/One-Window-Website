// Downloads each university's logo (from its "logoSource") into public/university-logos/
// and records the local path, so the website never loads logos from other websites.
// Only universities with an empty "logo" are fetched. Usage: node scripts/fetch-university-logos.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = "App/Frontend/content/universities";
const OUT = "App/Frontend/public/university-logos";
const TYPES = { "image/svg+xml": "svg", "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const done = [], failed = [];
for (const file of readdirSync(DIR).filter((f) => f.endsWith(".yaml"))) {
  const path = join(DIR, file);
  const text = readFileSync(path, "utf8");
  const source = text.match(/^logoSource:\s*"(.*)"$/m)?.[1];
  const logo = text.match(/^logo:\s*"(.*)"$/m)?.[1];
  if (!source || logo) continue;
  try {
    const res = await fetch(source, { headers: { "User-Agent": "OneWindowSite/1.0 (university logos)" }, redirect: "follow" });
    const type = (res.headers.get("content-type") ?? "").split(";")[0].trim();
    if (!res.ok || !TYPES[type]) throw new Error(`${res.status} ${type || "no type"}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length < 200) throw new Error("file too small to be a logo");
    const name = `${file.replace(/\.yaml$/, "")}.${TYPES[type]}`;
    writeFileSync(join(OUT, name), bytes);
    writeFileSync(path, text.replace(/^logo:\s*".*"$/m, `logo: "/university-logos/${name}"`));
    done.push(`${name} (${Math.round(bytes.length / 1024)} KB)`);
  } catch (error) {
    failed.push(`${file}: ${error.message} — ${source}`);
  }
  await sleep(Number(process.env.LOGO_DELAY_MS ?? 800)); // gentle on the image hosts
}
console.log(`Saved ${done.length}:\n  ${done.join("\n  ")}`);
if (failed.length) console.log(`\nFailed ${failed.length} (name tile stays):\n  ${failed.join("\n  ")}`);
