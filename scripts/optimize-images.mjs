// Runs first in `npm run build`. Keeps photos light automatically, so an image added through
// Keystatic can't quietly slow the site down:
//  • any used JPG/PNG/WebP over 150 KB becomes AVIF (max 1600 px wide) and every reference to it
//    in app/ and content/ is updated; large AVIFs are re-encoded the same way;
//  • the build then fails if a used image is still over 400 KB, naming the file.
// Skipped on purpose: link-preview images, icons and the logo (they must stay PNG/JPG).
import { readdir, readFile, writeFile, stat, unlink } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const pub = path.join(root, "App/Frontend/public");
const OPTIMIZE_OVER = 150 * 1024;
const LIMIT = 400 * 1024;
const keep = /^\/(og\/|og-image|icon-|one-window-orbital-logo)/;

async function walk(dir, test) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (!["node_modules", "generated", ".next", "dist"].includes(e.name)) out.push(...(await walk(full, test))); }
    else if (test(e.name)) out.push(full);
  }
  return out;
}

const sources = [...(await walk(path.join(root, "App/Frontend/app"), (n) => /\.(tsx?|css)$/.test(n))), ...(await walk(path.join(root, "App/Frontend/content"), (n) => /\.(mdoc|ya?ml|json)$/.test(n)))];
const text = new Map(await Promise.all(sources.map(async (f) => [f, await readFile(f, "utf8")])));
const isUsed = (url) => url.startsWith("/countries/hero/") || [...text.values()].some((t) => t.includes(url) || t.includes(encodeURI(url)));

let saved = 0;
const tooBig = [];
for (const file of await walk(pub, (n) => /\.(jpe?g|png|webp|avif)$/i.test(n))) {
  const url = "/" + path.relative(pub, file).split(path.sep).join("/");
  const { size } = await stat(file);
  if (size <= OPTIMIZE_OVER || keep.test(url) || !isUsed(url)) continue;
  const input = await readFile(file);
  // Standard setting first; very detailed photos step down until they fit the limit.
  let avif;
  for (const [width, quality] of [[1600, 58], [1600, 50], [1280, 50]]) {
    avif = await sharp(input).resize({ width, withoutEnlargement: true }).avif({ quality, effort: 6 }).toBuffer();
    if (avif.length <= LIMIT) break;
  }
  if (avif.length < size * 0.85 || (size > LIMIT && avif.length < size)) {
    const isAvif = /\.avif$/i.test(file);
    const target = isAvif ? file : file.replace(/\.\w+$/, ".avif");
    await writeFile(target, avif);
    if (!isAvif) {
      await unlink(file);
      const next = url.replace(/\.\w+$/, ".avif");
      for (const [f, t] of text) {
        const updated = t.split(url).join(next).split(encodeURI(url)).join(encodeURI(next));
        if (updated !== t) { text.set(f, updated); await writeFile(f, updated); }
      }
    }
    saved += size - avif.length;
    console.log(`[images] ${url}: ${size >> 10} KB -> ${avif.length >> 10} KB${isAvif ? "" : " (now .avif)"}`);
    if (avif.length > LIMIT) tooBig.push(`${url} (${avif.length >> 10} KB)`);
  } else if (size > LIMIT) tooBig.push(`${url} (${size >> 10} KB)`);
}
if (saved) console.log(`[images] saved ${Math.round(saved / 1024)} KB`);
if (tooBig.length) {
  console.error(`[images] Over the ${LIMIT >> 10} KB limit even after optimising; please supply a smaller file:\n  ${tooBig.join("\n  ")}`);
  process.exit(1);
}
