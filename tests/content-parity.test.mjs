// Homepage text and video stories moved into content/ must read exactly as before.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getTestimonials } from "../App/Frontend/app/lib/content/testimonials.ts";
import { getHomeContent } from "../App/Frontend/app/lib/content/home.ts";

const fixture = (name) => JSON.parse(readFileSync(new URL(`./fixtures/${name}.json`, import.meta.url), "utf8"));

test("video stories keep every field and their order", () => {
  assert.deepEqual(getTestimonials(), fixture("testimonials"));
});

test("homepage content keeps every item and its order", () => {
  const old = fixture("home-content");
  const home = getHomeContent();
  assert.deepEqual(home.proof, old.proof.map(([value, label]) => ({ value, label })));
  assert.deepEqual(home.universities, old.universityDestinations.map(([name, logo]) => ({ name, logo })));
  assert.deepEqual(home.team, old.consultants.map(([image, position, name, role, note]) => ({ image, position, name, role, note })));
  assert.deepEqual(home.services, old.services.map(([title, text]) => ({ title, text })));
  assert.deepEqual(home.steps, old.steps.map(([, title, text]) => ({ title, text })));
});

test("step numbers follow their order", () => {
  const old = fixture("home-content");
  assert.deepEqual(old.steps.map(([number]) => number), getHomeContent().steps.map((_, index) => String(index + 1).padStart(2, "0")));
});
