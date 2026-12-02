// For universities that still show a name tile, looks up the parent university's official logo
// on Wikidata (property P154) and records it as "logoSource". Then run:
//   node scripts/fetch-university-logos.mjs && node scripts/trim-university-logos.mjs
// Usage: node scripts/find-missing-logos.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = "App/Frontend/content/universities";
const UA = "OneWindowSite/1.0 (university logos)";
const EDUCATION = /universit|college|school|institut|academy|polytechnic|conservato|hochschule|politecnico/i;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let last = 0;
async function wd(params) {
  const url = `https://www.wikidata.org/w/api.php?${new URLSearchParams({ format: "json", ...params })}`;
  for (let attempt = 0; attempt < 10; attempt += 1) {
    await sleep(Math.max(0, last + 1100 - Date.now()));
    last = Date.now();
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (res.ok) {
      const json = await res.json();
      if (!json.error) return json;
    }
    await sleep(Math.min(60, 5 * (attempt + 1)) * 1000);
  }
  return {};
}

const found = [], missing = [];
for (const file of readdirSync(DIR).filter((f) => f.endsWith(".yaml"))) {
  const path = join(DIR, file);
  const text = readFileSync(path, "utf8");
  if (/^logo:\s*"\/.+"$/m.test(text) || /^logoSource:\s*"https?:.+"$/m.test(text)) continue; // already has one
  const name = text.match(/^name:\s*"(.*)"$/m)[1].split(",")[0].replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+(Dubai|Singapore)$/, "").trim();
  // Its own Wikidata entry first, then the parent university by name.
  const own = text.match(/^wikidata:\s*"(Q\d+)"$/m)?.[1];
  const search = await wd({ action: "wbsearchentities", search: name, language: "en", limit: "5", type: "item" });
  const ids = [own, ...(search.search ?? []).filter((s) => EDUCATION.test(`${s.description ?? ""} ${s.label}`)).map((s) => s.id)].filter(Boolean);
  let logo = "";
  for (const id of [...new Set(ids)].slice(0, 4)) {
    const file = (await wd({ action: "wbgetclaims", entity: id, property: "P154" })).claims?.P154?.[0]?.mainsnak?.datavalue?.value;
    if (file) {
      logo = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replace(/ /g, "_"))}?width=800`;
      break;
    }
  }
  if (!logo) {
    missing.push(name);
    continue;
  }
  writeFileSync(path, text.replace(/^logoSource:\s*".*"$/m, `logoSource: "${logo}"`));
  found.push(name);
}
console.log(`Logo found for ${found.length}:\n  ${found.join("\n  ")}`);
console.log(`\nStill no public logo for ${missing.length}:\n  ${missing.join("\n  ")}`);
