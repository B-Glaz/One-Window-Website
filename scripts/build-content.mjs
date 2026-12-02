// Turns the editable files in App/Frontend/content into data the website imports.
// Runs automatically before `dev`, `build`, `test` and while `admin` is open.
// Usage: node scripts/build-content.mjs [--watch]
import { mkdirSync, readdirSync, statSync, watch, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readAllArticles, readCountryGuides, readHome, readUniversities, readVideoStories } from "../App/Frontend/app/lib/content/source.ts";

const outDir = "App/Frontend/app/lib/content/generated";

// Folders that are not public pages, or not meant for search engines.
const hiddenRoutes = /(^|\/)(api|keystatic|thank-you|landingpage)(\/|$)/;
// Pages that only redirect elsewhere, or are not finished yet (they carry robots: noindex).
const unlistedRoutes = new Set(["/about", "/about/results", "/about/story", "/bachelors", "/india", "/free-resources", "/newsroom", "/events/europe"]);

function staticRoutes(dir = "App/Frontend/app", route = "") {
  const routes = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) {
      if (name === "page.tsx") routes.push(route || "/");
      continue;
    }
    if (name.startsWith("[") || name.startsWith("_") || ["components", "lib", "styles", "content", "countries-content", "navigation"].includes(name)) continue;
    const segment = name.startsWith("(") ? "" : `/${name}`;
    routes.push(...staticRoutes(path, route + segment));
  }
  return routes.filter((r) => !hiddenRoutes.test(r) && !unlistedRoutes.has(r)).sort();
}

async function build() {
  mkdirSync(outDir, { recursive: true });
  const [articles, stories, home, countries] = await Promise.all([readAllArticles(), readVideoStories(), readHome(), readCountryGuides()]);
  writeFileSync(join(outDir, "countries.json"), JSON.stringify(countries));
  const universities = await readUniversities();
  writeFileSync(join(outDir, "universities.json"), JSON.stringify(universities));
  writeFileSync(join(outDir, "blog.json"), JSON.stringify(articles));
  writeFileSync(join(outDir, "video-stories.json"), JSON.stringify(stories));
  writeFileSync(join(outDir, "home.json"), JSON.stringify(home));
  // Small index for the site search (⌘K): article titles, topics and a short preview.
  const search = articles.map((a) => ({ title: a.title, href: `/blog/${a.slug}`, group: "Articles", hint: a.tag, text: a.intro.slice(0, 160) }));
  writeFileSync(join(outDir, "search.json"), JSON.stringify(search));
  // Public pages for the sitemap: every static route plus every article.
  writeFileSync(join(outDir, "routes.json"), JSON.stringify([...staticRoutes(), ...articles.map((a) => `/blog/${a.slug}`)]));
  console.log(`[content] ${articles.length} blog articles, ${stories.length} video stories, ${countries.length} country guides, ${universities.length} universities, homepage`);
}

await import("./build-world-map.mjs"); // dotted world map + country outlines
await build();

if (process.argv.includes("--watch")) {
  let timer;
  watch("App/Frontend/content", { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => build().catch((error) => console.error("[content]", error.message)), 200);
  });
  console.log("[content] watching App/Frontend/content for changes");
}
