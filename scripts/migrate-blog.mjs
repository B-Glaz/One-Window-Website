// One-time move of the old blog.ts articles (snapshot in tests/fixtures/blog-articles.json)
// into one editable file per article: App/Frontend/content/blog/<slug>.mdoc
// Usage: node scripts/migrate-blog.mjs
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const articles = JSON.parse(readFileSync("tests/fixtures/blog-articles.json", "utf8"));
const outDir = "App/Frontend/content/blog";
if (existsSync(outDir) && readdirSync(outDir).some((name) => name.endsWith(".mdoc"))) {
  console.error("content/blog already has articles. This one-time migration would overwrite edits, so it stopped.");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

/** Make plain text safe for Markdoc so it reads back exactly as written. */
export function escapeText(text) {
  return text
    .replace(/[\\*_`[\]<>{}&|~]/g, (char) => `\\${char}`)
    .replace(/^(#+|[-+])(?=\s|$)/, (match) => `\\${match}`)
    .replace(/^(\d+)([.)])/, "$1\\$2");
}

const yaml = (value) => JSON.stringify(value); // JSON strings are valid YAML scalars

// Newest first: the first article in the old list gets the latest sort date.
const start = Date.UTC(2026, 10, 30);

articles.forEach((article, index) => {
  const sortDate = new Date(start - index * 86_400_000).toISOString().slice(0, 10);
  const front = [
    "---",
    `title: ${yaml(article.title)}`,
    `tag: ${yaml(article.tag)}`,
    `published: ${yaml(article.published)}`,
    ...(article.sourceUrl ? [`sourceUrl: ${yaml(article.sourceUrl)}`] : []),
    `imageUrl: ${yaml(article.imageUrl)}`,
    `sortDate: ${sortDate}`,
    `intro: ${yaml(article.intro)}`,
    "---",
  ];
  const body = [];
  for (const section of article.sections) {
    body.push(`## ${escapeText(section.heading)}`);
    for (const paragraph of section.paragraphs ?? []) body.push(escapeText(paragraph));
    if (section.bullets?.length) body.push(section.bullets.map((bullet) => `- ${escapeText(bullet)}`).join("\n"));
    for (const sub of section.subsections ?? []) {
      body.push(`### ${escapeText(sub.heading)}`);
      for (const paragraph of sub.paragraphs) body.push(escapeText(paragraph));
    }
  }
  writeFileSync(`${outDir}/${article.slug}.mdoc`, `${front.join("\n")}\n\n${body.join("\n\n")}\n`);
});

console.log(`Wrote ${articles.length} articles to ${outDir}`);
