// Makes every university logo fill its box: trims the empty margins many logo files have,
// and saves a tight, sharp copy as public/university-logos/trimmed/<slug>.png.
// The original download stays untouched. Re-run after fetch-university-logos.mjs.
// Usage: node scripts/trim-university-logos.mjs
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const DIR = "App/Frontend/content/universities";
const PUBLIC = "App/Frontend/public";
const OUT = "university-logos/trimmed";
mkdirSync(join(PUBLIC, OUT), { recursive: true });

const report = [];
for (const file of readdirSync(DIR).filter((f) => f.endsWith(".yaml"))) {
  const path = join(DIR, file);
  const text = readFileSync(path, "utf8");
  const logo = text.match(/^logo:\s*"(.*)"$/m)?.[1];
  if (!logo) continue;
  const source = logo.includes("/trimmed/") ? text.match(/^logoOriginal:\s*"(.*)"$/m)?.[1] ?? logo : logo;
  try {
    const input = readFileSync(join(PUBLIC, source));
    // Render big (SVGs too), lay on white, then cut away white/transparent borders.
    const flat = await sharp(input, { density: 300 }).resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: false })
      .flatten({ background: "#ffffff" }).png().toBuffer();
    const before = await sharp(flat).metadata();
    const trimmed = await sharp(flat).trim({ background: "#ffffff", threshold: 18 }).toBuffer({ resolveWithObject: true });
    // A little breathing room, then a sharp size for 2x screens.
    const pad = Math.round(Math.max(trimmed.info.width, trimmed.info.height) * 0.04);
    const out = await sharp(trimmed.data)
      .extend({ top: pad, bottom: pad, left: pad, right: pad, background: "#ffffff" })
      .resize({ height: 200, width: 640, fit: "inside" })
      .png({ compressionLevel: 9, palette: true })
      .toBuffer();
    const name = `${file.replace(/\.yaml$/, "")}.png`;
    writeFileSync(join(PUBLIC, OUT, name), out);
    let next = text.replace(/^logo:\s*".*"$/m, `logo: "/${OUT}/${name}"`);
    next = /^logoOriginal:/m.test(next) ? next : next.replace(/^(logo: .*)$/m, `$1\nlogoOriginal: "${source}"`);
    writeFileSync(path, next);
    const kept = Math.round((trimmed.info.width * trimmed.info.height * 100) / (before.width * before.height));
    report.push(`${name.padEnd(48)} logo was ${String(kept).padStart(3)}% of its file`);
  } catch (error) {
    report.push(`${file}: ${error.message}`);
  }
}
console.log(report.sort((a, b) => parseInt(a.match(/(\d+)%/)?.[1] ?? 999) - parseInt(b.match(/(\d+)%/)?.[1] ?? 999)).join("\n"));
