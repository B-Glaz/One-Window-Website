// Adds universities to the site's list (App/Frontend/content/universities/<slug>.yaml).
//
//   node scripts/add-universities.mjs <file.html | file.json | file.csv> [--dry]
//
// Accepts the "Top 50 … Logo Alternatives" HTML gallery format, a JSON array of
// { name, country, rank?, image?, brand? }, or CSV lines "Name, Country".
// For every university it:
//   1. matches the country to a site country page (uk, usa, germany, …),
//   2. finds its campus on Wikidata and takes the coordinates from there,
//   3. checks the coordinates really fall inside that country (no guessed pins),
//   4. skips or merges duplicates (same Wikidata entry or same name), never repeats.
// Anything it cannot place with confidence is listed at the end and NOT added.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = "App/Frontend/content/universities";
const dry = process.argv.includes("--dry");
const input = process.argv.slice(2).find((a) => !a.startsWith("--"));
if (!input) {
  console.error("Usage: node scripts/add-universities.mjs <file> [--dry]");
  process.exit(1);
}

import { COUNTRIES, countrySlug, inCountry, nameKey, slugify } from "./lib/universities.mjs";

// ── Reading the input ────────────────────────────────────────────────
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;|&rsquo;|’/g, "'").replace(/&quot;/g, '"').replace(/<[^>]+>/g, "").trim();

function readInput(path) {
  const text = readFileSync(path, "utf8");
  if (path.endsWith(".json")) return JSON.parse(text);
  if (/<article class="card"/.test(text)) {
    return [...text.matchAll(/<article class="card"[\s\S]*?<\/article>/g)].map(([card]) => {
      const meta = card.match(/<div class="meta"><span>(.*?)<\/span><span>(.*?)<\/span>/);
      return {
        name: decode(card.match(/<h2>([\s\S]*?)<\/h2>/)[1]),
        country: decode(meta[2]),
        rank: Number(meta[1].replace(/\D/g, "")) || undefined,
        image: card.match(/<img[^>]*src="([^"]+)"/)?.[1],
        brand: card.match(/class="btn" href="([^"]+)"/)?.[1],
      };
    });
  }
  return text.split(/\r?\n/).map((l) => l.split(/[,|\t]/).map((c) => c.trim())).filter(([n, c]) => n && c).map(([name, country]) => ({ name, country }));
}

// ── Finding the campus on Wikidata ───────────────────────────────────
const UA = "OneWindowSite/1.0 (university map data)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let lastCall = 0;
// Polite to Wikidata: about one request a second, and wait as long as it asks when busy.
const wd = async (params) => {
  const url = `https://www.wikidata.org/w/api.php?${new URLSearchParams({ format: "json", maxlag: "5", ...params })}`;
  for (let attempt = 0; attempt < 6; attempt += 1) {
    await sleep(Math.max(0, lastCall + 1100 - Date.now()));
    lastCall = Date.now();
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (res.ok) return res.json();
    const wait = Number(res.headers.get("retry-after")) || 5 * (attempt + 1);
    await sleep(wait * 1000);
  }
  throw new Error(`Wikidata kept refusing: ${url}`);
};

/** Search variants: the name as given, then without brackets/"The"/qualifiers. */
function queries(name) {
  const variants = [
    name,
    name.replace(/\s*\((.*?)\)\s*/, "–$1"), // "University of Michigan (Dearborn)" → "University of Michigan–Dearborn"
    name.replace(/\s*\(.*?\)\s*/g, " ").trim(),
    name.replace(/^The\s+/i, ""),
    name.replace(/,.*$/, ""), // "Trinity College Dublin, The University of Dublin" → "Trinity College Dublin"
  ];
  return [...new Set(variants.map((v) => v.replace(/\s+/g, " ").trim()))];
}

async function locate(name, country) {
  for (const q of queries(name)) {
    const found = await wd({ action: "wbsearchentities", search: q, language: "en", limit: "6", type: "item" });
    const ids = (found.search ?? []).map((s) => s.id);
    if (!ids.length) continue;
    const labels = Object.fromEntries((found.search ?? []).map((s) => [s.id, s.label]));
    for (const id of ids) {
      // Only the coordinate claim (P625): small, cheap requests.
      const { claims } = await wd({ action: "wbgetclaims", entity: id, property: "P625" });
      const coord = claims?.P625?.[0]?.mainsnak?.datavalue?.value;
      if (!coord) continue;
      const { latitude: lat, longitude: lng } = coord;
      if (inCountry(country, lat, lng)) {
        return { wikidata: id, label: labels[id] ?? q, lat: Number(lat.toFixed(5)), lng: Number(lng.toFixed(5)) };
      }
    }
  }
  return null;
}

// ── Existing list (for de-duplication) ───────────────────────────────
const yamlValue = (v) => (typeof v === "number" || typeof v === "boolean" ? String(v) : JSON.stringify(v));
const readYaml = (file) =>
  Object.fromEntries(
    readFileSync(file, "utf8")
      .split(/\r?\n/)
      .filter((l) => /^\w+:/.test(l))
      .map((l) => {
        const [, k, v] = l.match(/^(\w+):\s*(.*)$/);
        return [k, v.startsWith('"') ? JSON.parse(v) : v === "true" ? true : v === "false" ? false : Number.isNaN(Number(v)) || v === "" ? v : Number(v)];
      }),
  );

mkdirSync(OUT, { recursive: true });
const existing = readdirSync(OUT).filter((f) => f.endsWith(".yaml")).map((f) => ({ file: join(OUT, f), ...readYaml(join(OUT, f)) }));

const rows = readInput(input);
const added = [], merged = [], skipped = [], unplaced = [];
const seenThisRun = new Set();

for (const row of rows) {
  const country = countrySlug(row.country ?? "");
  if (!country) {
    unplaced.push(`${row.name} — unknown country "${row.country}" (add it to COUNTRIES in this script)`);
    continue;
  }
  const key = nameKey(row.name);
  if (seenThisRun.has(key)) {
    skipped.push(`${row.name} — listed twice in this file`);
    continue;
  }
  seenThisRun.add(key);

  let match = existing.find((u) => nameKey(u.name) === key);
  const place = match?.lat ? null : await locate(row.name, country);
  if (!match && place) match = existing.find((u) => u.wikidata === place.wikidata);
  if (!match && !place) {
    unplaced.push(`${row.name} (${country}) — no Wikidata location inside ${country}; add lat/lng by hand`);
    continue;
  }

  const record = {
    name: match?.name ?? row.name,
    country,
    lat: match?.lat || place.lat,
    lng: match?.lng || place.lng,
    wikidata: match?.wikidata || place.wikidata,
    qsRank: row.rank ?? match?.qsRank ?? "",
    featured: match?.featured ?? false,
    logo: match?.logo ?? "",
    logoSource: row.image ?? match?.logoSource ?? "",
    brandPage: row.brand ?? match?.brandPage ?? "",
  };
  const file = match?.file ?? join(OUT, `${slugify(row.name)}.yaml`);
  if (!dry) writeFileSync(file, Object.entries(record).map(([k, v]) => `${k}: ${yamlValue(v)}`).join("\n") + "\n");
  (match ? merged : added).push(`${record.name} (${country}) ${record.lat}, ${record.lng}${place ? ` ← Wikidata ${place.wikidata} "${place.label}"` : ""}`);
  if (!match) existing.push({ file, ...record });
}

const show = (title, list) => list.length && console.log(`\n${title} (${list.length})\n  ${list.join("\n  ")}`);
show("Added", added);
show("Already listed — updated, not repeated", merged);
show("Skipped duplicates", skipped);
show("NOT added — needs a human", unplaced);
if (dry) console.log("\n(dry run: nothing written)");
