// Node-only: reads App/Frontend/content. Used by scripts/build-content.mjs, never by pages
// (the dev server runs pages in a worker runtime with no file system).
import { existsSync } from "node:fs";
import { join } from "node:path";
import Markdoc, { type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader, type EntryWithResolvedLinkedFiles } from "@keystatic/core/reader";
import keystaticConfig from "../../../keystatic.config.ts";
import { parseGuide, type GuideSection } from "./country-guide.ts";

/** A paragraph or list item: plain text (for search, reading time) plus a renderable tree (bold, links). */
export type RichText = { text: string; node: RenderableTreeNode };

export type BlogSection = {
  heading: string;
  paragraphs: RichText[];
  bullets: RichText[];
  subsections: Array<{ heading: string; paragraphs: RichText[]; bullets: RichText[] }>;
};

export type BlogArticle = {
  slug: string;
  title: string;
  tag: string;
  published: string;
  sourceUrl: string;
  imageUrl: string;
  sortDate: string;
  intro: string;
  sections: BlogSection[];
};

// `next build` runs from the repo root; the dev server and Keystatic run from App/Frontend.
const frontendRoot = existsSync(join(process.cwd(), "keystatic.config.ts"))
  ? process.cwd()
  : join(process.cwd(), "App", "Frontend");
const reader = createReader(frontendRoot, keystaticConfig);

function plainText(node: Node): string {
  if (node.type === "text") return String(node.attributes.content ?? "");
  if (node.type === "softbreak" || node.type === "hardbreak") return "\n";
  return node.children.map(plainText).join("");
}

function rich(node: Node): RichText {
  return { text: plainText(node), node: Markdoc.transform(node) };
}

/** Group a Markdoc document into ## sections and ### subsections. */
function toSections(document: Node): BlogSection[] {
  const sections: BlogSection[] = [];
  for (const block of document.children) {
    const section = sections.at(-1);
    const sub = section?.subsections.at(-1);
    if (block.type === "heading" && block.attributes.level === 2) {
      sections.push({ heading: plainText(block), paragraphs: [], bullets: [], subsections: [] });
    } else if (block.type === "heading" && section) {
      section.subsections.push({ heading: plainText(block), paragraphs: [], bullets: [] });
    } else if (block.type === "paragraph" && section) {
      (sub ?? section).paragraphs.push(rich(block.children[0] ?? block));
    } else if (block.type === "list" && section) {
      (sub ?? section).bullets.push(...block.children.map((item) => rich(item.children[0] ?? item)));
    }
  }
  return sections;
}

type BlogEntry = EntryWithResolvedLinkedFiles<(typeof keystaticConfig)["collections"]["blog"]>;

function load(slug: string, entry: BlogEntry): BlogArticle {
  const { node } = entry.body;
  return {
    slug,
    title: entry.title,
    tag: entry.tag,
    published: entry.published,
    sourceUrl: entry.sourceUrl ?? "",
    imageUrl: entry.image ?? entry.imageUrl,
    sortDate: entry.sortDate ?? "",
    intro: entry.intro,
    sections: toSections(node),
  };
}

/** All articles, newest sort date first. */
export async function readAllArticles(): Promise<BlogArticle[]> {
  const entries = await reader.collections.blog.all({ resolveLinkedFiles: true });
  const articles = entries.map(({ slug, entry }) => load(slug, entry));
  return articles.sort((a, b) => b.sortDate.localeCompare(a.sortDate));
}


export type VideoStory = { name: string; outcome: string; summary: string; trustLine: string; video: string };

/** Video stories, lowest position first. */
export async function readVideoStories(): Promise<VideoStory[]> {
  const entries = await reader.collections.videoStories.all();
  return entries
    .sort((a, b) => a.entry.position - b.entry.position)
    .map(({ entry }) => ({ name: entry.name, outcome: entry.outcome, summary: entry.summary, trustLine: entry.trustLine, video: entry.video }));
}

export type HomeContent = {
  proof: Array<{ value: string; label: string }>;
  universities: Array<{ name: string; logo: string }>;
  team: Array<{ image: string; position: string; name: string; role: string; note: string }>;
  services: Array<{ title: string; text: string }>;
  steps: Array<{ title: string; text: string }>;
};

export async function readHome(): Promise<HomeContent> {
  const home = await reader.singletons.home.readOrThrow();
  return {
    proof: home.proof.map(({ value, label }) => ({ value, label })),
    universities: home.universities.map(({ name, logo }) => ({ name, logo })),
    team: home.team.map(({ image, position, name, role, note }) => ({ image, position, name, role, note })),
    services: home.services.map(({ title, text }) => ({ title, text })),
    steps: home.steps.map(({ title, text }) => ({ title, text })),
  };
}

export type CountryGuide = {
  slug: string;
  name: string;
  heroTitle: string;
  heroDescription: string;
  heroCta: string;
  image: string;
  sections: GuideSection[];
};

export async function readCountryGuides(): Promise<CountryGuide[]> {
  const entries = await reader.collections.countries.all({ resolveLinkedFiles: true });
  return entries
    .map(({ slug, entry }) => ({
      slug,
      name: entry.name,
      heroTitle: entry.heroTitle,
      heroDescription: entry.heroDescription,
      heroCta: entry.heroCta,
      image: entry.image,
      sections: parseGuide(entry.body.node),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export type University = {
  slug: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  qsRank: number | null;
  featured: boolean;
  logo: string;
};

/** Every university on the map, best QS rank first (unranked last). */
export async function readUniversities(): Promise<University[]> {
  const entries = await reader.collections.universities.all();
  return entries
    .map(({ slug, entry }) => ({
      slug,
      name: entry.name,
      country: entry.country,
      lat: entry.lat,
      lng: entry.lng,
      qsRank: entry.qsRank ?? null,
      featured: entry.featured,
      logo: entry.logo,
    }))
    .sort((a, b) => (a.qsRank ?? 9999) - (b.qsRank ?? 9999) || a.name.localeCompare(b.name));
}
