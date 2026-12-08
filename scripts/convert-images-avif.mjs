// Converts the site's raster images (PNG, JPEG, WebP, GIF) in App/Frontend/public to AVIF,
// then points every reference in code and content at the .avif file.
//
//   node scripts/convert-images-avif.mjs          convert + rewrite references
//   node scripts/convert-images-avif.mjs --dry    only report what would change
//
// Originals stay in place (nothing outside the site breaks if it linked to them).
// Safe to run again: files that already have an .avif twin are skipped.
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(root, "App/Frontend/public");
const dry = process.argv.includes("--dry");

// Stay as they are: read by search engines or other services that may not accept AVIF.
const KEEP = new Set(["one-window-orbital-logo.png", "one-window-logo.png"]);
const RASTER = /\.(png|jpe?g|webp|gif)$/i;

// Where references live (source files only; generated JSON is rebuilt from these).
const REFERENCE_DIRS = ["App/Frontend/app", "App/Frontend/content"].map((dir) => path.join(root, dir));
const REFERENCE_FILES = /\.(tsx?|css|mdoc|ya?ml|md|json)$/i;
const SKIP_DIRS = new Set(["node_modules", ".next", "generated"]);

async function walk(dir, match, skip = new Set()) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!skip.has(entry.name)) out.push(...(await walk(full, match, skip)));
    } else if (match.test(entry.name)) out.push(full);
  }
  return out;
}

const toUrl = (file) => "/" + path.relative(publicDir, file).split(path.sep).join("/");
const avifOf = (file) => file.replace(RASTER, ".avif");

// 1. Convert.
const images = (await walk(publicDir, RASTER)).filter((file) => !KEEP.has(path.basename(file)));
let before = 0;
let after = 0;
const converted = [];
for (const file of images) {
  const target = avifOf(file);
  const size = (await stat(file)).size;
  if (!existsSync(target) && !dry) {
    const animated = /\.gif$/i.test(file);
    await sharp(file, { animated })
      .avif({ quality: 60, effort: 5, chromaSubsampling: "4:4:4" })
      .toFile(target);
  }
  before += size;
  after += existsSync(target) ? (await stat(target)).size : 0;
  converted.push(file);
}

// 2. Rewrite references: plain and URL-encoded forms of each public path.
const replacements = [];
for (const file of converted) {
  const url = toUrl(file);
  const avif = toUrl(avifOf(file));
  replacements.push([url, avif]);
  const encoded = encodeURI(url);
  if (encoded !== url) replacements.push([encoded, encodeURI(avif)]);
}
replacements.sort((a, b) => b[0].length - a[0].length);

const changedFiles = [];
for (const dir of REFERENCE_DIRS) {
  for (const file of await walk(dir, REFERENCE_FILES, SKIP_DIRS)) {
    const text = await readFile(file, "utf8");
    let next = text;
    for (const [from, to] of replacements) {
      if (next.includes(from)) next = next.split(from).join(to);
    }
    if (next !== text) {
      changedFiles.push(path.relative(root, file));
      if (!dry) await writeFile(file, next);
    }
  }
}

const mb = (bytes) => (bytes / 1024 / 1024).toFixed(1);
console.log(`[avif] ${converted.length} images: ${mb(before)} MB -> ${mb(after)} MB${dry ? " (dry run)" : ""}`);
console.log(`[avif] references updated in ${changedFiles.length} files`);
for (const file of changedFiles) console.log("  " + file);
