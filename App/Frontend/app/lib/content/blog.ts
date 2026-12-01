// Blog articles for the website. Edit articles at /keystatic (run `npm run admin`);
// the data below is rebuilt from content/blog by scripts/build-content.mjs.
import articlesData from "./generated/blog.json" with { type: "json" };
import type { BlogArticle } from "./blog-source.ts";

export type { BlogArticle, BlogSection, RichText } from "./blog-source.ts";

const articles = articlesData as unknown as BlogArticle[];
const bySlug = new Map(articles.map((article) => [article.slug, article]));

/** All articles, newest first. */
export async function getAllArticles(): Promise<BlogArticle[]> {
  return articles;
}

export async function getArticle(slug: string): Promise<BlogArticle | null> {
  return bySlug.get(slug) ?? null;
}
