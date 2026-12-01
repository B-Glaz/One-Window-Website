// Every article moved into content/blog must read exactly as it did in the old blog.ts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getAllArticles, getArticle } from "../App/Frontend/app/lib/content/blog.ts";

const before = JSON.parse(readFileSync(new URL("./fixtures/blog-articles.json", import.meta.url), "utf8"));

const texts = (items = []) => items.map((item) => (typeof item === "string" ? item : item.text));
const shape = (article) => ({
  slug: article.slug,
  title: article.title,
  tag: article.tag,
  published: article.published,
  sourceUrl: article.sourceUrl ?? "",
  imageUrl: article.imageUrl,
  intro: article.intro,
  sections: article.sections.map((section) => ({
    heading: section.heading,
    paragraphs: texts(section.paragraphs),
    bullets: texts(section.bullets),
    subsections: (section.subsections ?? []).map((sub) => ({ heading: sub.heading, paragraphs: texts(sub.paragraphs) })),
  })),
});

test("every old article exists in the same order", async () => {
  const after = await getAllArticles();
  assert.deepEqual(after.map((a) => a.slug), before.map((a) => a.slug));
});

test("every article reads exactly as before", async () => {
  for (const old of before) {
    const now = await getArticle(old.slug);
    assert.ok(now, `missing ${old.slug}`);
    assert.deepEqual(shape(now), shape(old), old.slug);
  }
});

test("an unknown slug returns null", async () => {
  assert.equal(await getArticle("no-such-article"), null);
});
