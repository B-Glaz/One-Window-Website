// Turns the editable files in App/Frontend/content into data the website imports.
// Runs automatically before `dev`, `build`, `test` and while `admin` is open.
// Usage: node scripts/build-content.mjs [--watch]
import { mkdirSync, watch, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readAllArticles, readHome, readVideoStories } from "../App/Frontend/app/lib/content/source.ts";

const outDir = "App/Frontend/app/lib/content/generated";

async function build() {
  mkdirSync(outDir, { recursive: true });
  const [articles, stories, home] = await Promise.all([readAllArticles(), readVideoStories(), readHome()]);
  writeFileSync(join(outDir, "blog.json"), JSON.stringify(articles));
  writeFileSync(join(outDir, "video-stories.json"), JSON.stringify(stories));
  writeFileSync(join(outDir, "home.json"), JSON.stringify(home));
  // Small index for the site search (⌘K): article titles, topics and a short preview.
  const search = articles.map((a) => ({ title: a.title, href: `/blog/${a.slug}`, group: "Articles", hint: a.tag, text: a.intro.slice(0, 160) }));
  writeFileSync(join(outDir, "search.json"), JSON.stringify(search));
  console.log(`[content] ${articles.length} blog articles, ${stories.length} video stories, homepage`);
}

await build();

if (process.argv.includes("--watch")) {
  let timer;
  watch("App/Frontend/content", { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => build().catch((error) => console.error("[content]", error.message)), 200);
  });
  console.log("[content] watching App/Frontend/content for changes");
}
