// Copies images still loaded from the old WordPress site (onewindow.co/wp-content/uploads/...)
// into App/Frontend/public/images/blog/legacy as AVIF, and points every reference at the local copy.
// Why: each hotlinked image depended on the old server staying up and cost a third-party request.
//
//   node scripts/localize-legacy-images.mjs        download, convert, rewrite
//   node scripts/localize-legacy-images.mjs --dry  list what would change
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "App/Frontend/public/images/blog/legacy");
const dirs = ["App/Frontend/content", "App/Frontend/app"].map((d) => path.join(root, d));
const dry = process.argv.includes("--dry");
const PATTERN = /https:\/\/onewindow\.co\/wp-content\/uploads\/[^"'\s)]+/g;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (!["node_modules", "generated", ".next"].includes(e.name)) out.push(...(await walk(full))); }
    else if (/\.(mdoc|ya?ml|tsx?|md|json)$/.test(e.name)) out.push(full);
  }
  return out;
}

const files = (await Promise.all(dirs.map(walk))).flat();
const urls = new Set();
for (const f of files) for (const m of (await readFile(f, "utf8")).matchAll(PATTERN)) urls.add(m[0]);

const map = new Map();
for (const url of urls) {
  // 2021/05/Loan-for-study.png -> 2021-05-loan-for-study.avif
  const rel = url.split("/uploads/")[1];
  const name = rel.replace(/\.[a-z0-9]+$/i, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase() + ".avif";
  map.set(url, `/images/blog/legacy/${name}`);
  if (dry || existsSync(path.join(outDir, name))) continue;
  const res = await fetch(url);
  if (!res.ok) { console.warn("skip (HTTP " + res.status + "):", url); map.delete(url); continue; }
  await mkdir(outDir, { recursive: true });
  await sharp(Buffer.from(await res.arrayBuffer()))
    .resize({ width: 1200, withoutEnlargement: true })
    .avif({ quality: 60, effort: 5 })
    .toFile(path.join(outDir, name));
}

let changed = 0;
for (const f of files) {
  const text = await readFile(f, "utf8");
  const next = text.replace(PATTERN, (u) => map.get(u) ?? u);
  if (next !== text) { changed++; if (!dry) await writeFile(f, next); }
}
console.log(`[legacy images] ${map.size} of ${urls.size} localized; references updated in ${changed} files${dry ? " (dry run)" : ""}`);
