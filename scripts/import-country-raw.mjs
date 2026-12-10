// One-time import: moves the older plain-text country profiles (no Word document yet)
// into country guides at App/Frontend/content/countries/<slug>.mdoc, keeping the wording.
// Usage: node scripts/import-country-raw.mjs [--force]
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const countries = {
  australia: { name: "Australia", image: "/monuments/monument-australia.avif" },
  canada: { name: "Canada", image: "/monuments-premium/monument-canada.png" },
  "hong-kong": { name: "Hong Kong", image: "/monuments-premium/monument-hong-kong.png" },
  "new-zealand": { name: "New Zealand", image: "/monuments-premium/monument-new-zealand.png" },
  sweden: { name: "Sweden", image: "/monuments-premium/monument-sweden.png" },
};

const MAJOR =
  /^(why (study|choose)|types of|universities|top universities|popular|eligibility|admission|application|cost|tuition|living|expenses|scholarship|funding|financ|(student )?visa|work|part.?time|career|post.?study|jobs|intakes?|student life|life in|faq|frequently)/i;

// Escapes Markdoc characters, but keeps **bold** that the old text already used.
const escapeText = (text) =>
  text
    .split(/(\*\*[^*]+\*\*)/)
    .map((piece) => {
      const bold = piece.match(/^\*\*([^*]+)\*\*$/);
      const safe = (bold ? bold[1] : piece).replace(/[\\*_`[\]<>{}|~]/g, (c) => `\\${c}`);
      return bold ? `**${safe.trim()}**` : safe;
    })
    .join("")
    .replace(/^(#+|[-+])(?=\s|$)/, (m) => `\\${m}`)
    .replace(/^(\d+)([.)])/, "$1\\$2");

const isHeading = (line) => line.length <= 70 && !/[.,;]$/.test(line) && !/^\d[\d,]*$/.test(line) && line.split(" ").length <= 10;

function convert(raw) {
  const lines = raw.split(/\n/).map((l) => l.trim()).filter(Boolean);
  const intro = lines.shift() ?? "";
  const out = [];
  let sawSection = false;
  // Short profiles are a single paragraph: keep it as the overview too.
  if (!lines.length) return { intro: intro.split(/(?<=\.)\s/)[0], body: `## Overview\n\n${escapeText(intro)}\n` };
  for (const [index, rawLine] of lines.entries()) {
    // "**Note text" (opening stars, no closing) marks a note in the old text: show it as a highlighted note.
    if (/^\*\*(?!.*\*\*)/.test(rawLine)) {
      out.push(`**${escapeText(rawLine.slice(2).trim())}**`);
      continue;
    }
    const line = rawLine;
    // Old tables arrive as tab-separated rows: header rows are dropped, data rows become facts.
    if (line.includes("\t")) {
      const cells = line.split("\t").map((c) => c.trim()).filter(Boolean);
      const isHeader = !/\d/.test(line) && lines[index + 1]?.includes("\t");
      if (isHeader || cells.length < 2) continue;
      out.push(`**${escapeText(cells[0])}:** ${escapeText(cells.slice(1).join(" · "))}`);
      continue;
    }
    const numbered = line.match(/^\d+[.)]\s*(.+?):?$/);
    if (numbered && isHeading(numbered[1])) {
      out.push(`### ${escapeText(numbered[1])}`); // a reason or point, not a step: number dropped
      continue;
    }
    const fact = line.match(/^([^:]{2,60}):\s+(.+)$/);
    if (fact && !line.endsWith("?")) {
      out.push(`**${escapeText(fact[1])}:** ${escapeText(fact[2])}`);
      continue;
    }
    if (/FAQ/i.test(line) && isHeading(line)) {
      out.push(`## ${escapeText(line.replace(/’s$|'s$/, "s"))}`);
      continue;
    }
    if (line.endsWith(":") || line.endsWith("–")) {
      out.push(escapeText(line)); // a lead-in sentence for the list that follows
      continue;
    }
    if (isHeading(line)) {
      const heading = line.replace(/:$/, "");
      const major = MAJOR.test(heading) || !sawSection;
      sawSection ||= major;
      out.push(`${major ? "##" : "###"} ${escapeText(heading)}`);
      continue;
    }
    out.push(escapeText(line));
  }
  // Headings with nothing under them are really list items (courses, cities, documents): merge each run into a list.
  // Inside such a run, an empty "##" line (a word like "Tuition fees" that looked like a topic) is also an item.
  const isHead = (l, anyLevel) => l?.startsWith("### ") || (anyLevel && l?.startsWith("## "));
  const isEmptyHead = (i, anyLevel = false) => isHead(out[i], anyLevel) && (out[i + 1] === undefined || out[i + 1].startsWith("#"));
  for (let i = 0; i < out.length; i += 1) {
    if (!isEmptyHead(i) || !isEmptyHead(i + 1, true)) continue;
    const items = [];
    while (isEmptyHead(i, items.length > 0)) items.push(`- ${out.splice(i, 1)[0].replace(/^#+ /, "")}`);
    out.splice(i, 0, items.join("\n"));
  }
  // A guide must start with a section heading.
  if (!out[0]?.startsWith("## ")) out.unshift("## Overview");
  return { intro, body: out.join("\n\n") + "\n" };
}

for (const [slug, info] of Object.entries(countries)) {
  const dest = `App/Frontend/content/countries/${slug}.mdoc`;
  if (existsSync(dest) && !process.argv.includes("--force")) {
    console.log("skip (exists)", dest);
    continue;
  }
  const source = readFileSync(`App/Frontend/app/countries-content/${slug}.ts`, "utf8");
  const match = source.match(/rawContent:\s*("(?:[^"\\]|\\.)*")/s) ?? source.match(/rawContent:\s*`([\s\S]*?)`/);
  const raw = match[1].startsWith('"') ? JSON.parse(match[1]) : match[1];
  const { intro, body } = convert(raw);
  const front = ["---", `name: ${JSON.stringify(info.name)}`, `heroTitle: ${JSON.stringify(`Study in ${info.name}`)}`, `heroDescription: ${JSON.stringify(intro)}`, `image: ${JSON.stringify(info.image)}`, "---"];
  writeFileSync(dest, `${front.join("\n")}\n\n${body}`);
  console.log("wrote", dest, (body.match(/^## /gm) ?? []).length, "sections");
}
