// Rules that keep the university map accurate and free of repeats.
import { test } from "node:test";
import assert from "node:assert/strict";
import { countrySlug, inCountry, nameKey } from "../scripts/lib/universities.mjs";

test("country names from lists map to the site's country pages", () => {
  assert.equal(countrySlug("United States"), "usa");
  assert.equal(countrySlug("USA"), "usa");
  assert.equal(countrySlug("United Kingdom"), "uk");
  assert.equal(countrySlug("Hong Kong SAR, China"), "hong-kong");
  assert.equal(countrySlug("Dubai"), "dubai");
  assert.equal(countrySlug("Narnia"), null);
});

test("a pin outside its country is rejected", () => {
  assert.equal(inCountry("uk", 51.4988, -0.1749), true); // Imperial, London
  assert.equal(inCountry("uk", 25.12, 55.42), false); // a Dubai campus is not in the UK
  assert.equal(inCountry("dubai", 25.12, 55.42), true);
  assert.equal(inCountry("usa", 52.2, 0.12), false); // Cambridge UK is not Cambridge, Massachusetts
});

test("the same university written two ways is one entry", () => {
  assert.equal(nameKey("The University of Sydney"), nameKey("University of Sydney"));
  assert.equal(nameKey("Université de Montréal"), nameKey("Universite de Montreal"));
  assert.notEqual(nameKey("University of Birmingham"), nameKey("University of Birmingham Dubai"));
});

// Every saved university sits inside its own country's real borders (Natural Earth 1:50m),
// allowing ~8 km for waterfront campuses (Manhattan, Point Grey) the 1:50m coastline cuts off.
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { feature } from "topojson-client";

const require = createRequire(import.meta.url);
const world = require("world-atlas/countries-50m.json");
const shapes = feature(world, world.objects.countries).features;
const MAP_NAMES = { usa: "United States of America", uk: "United Kingdom", canada: "Canada", australia: "Australia", "new-zealand": "New Zealand", ireland: "Ireland", germany: "Germany", france: "France", netherlands: "Netherlands", italy: "Italy", spain: "Spain", switzerland: "Switzerland", sweden: "Sweden", denmark: "Denmark", luxembourg: "Luxembourg", malta: "Malta", singapore: "Singapore", "hong-kong": "Hong Kong", dubai: "United Arab Emirates" };

const inRing = ([x, y], ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const inShape = (pt, geometry) =>
  (geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates).some(([outer, ...holes]) => inRing(pt, outer) && !holes.some((h) => inRing(pt, h)));

test("every university pin is inside its own country", () => {
  const dir = "App/Frontend/content/universities";
  const wrong = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".yaml"))) {
    const text = readFileSync(`${dir}/${file}`, "utf8");
    const get = (k) => text.match(new RegExp(`^${k}:[ \\t]*"?([^"\\n]*)"?$`, "m"))?.[1];
    const [lat, lng, country] = [Number(get("lat")), Number(get("lng")), get("country")];
    const shape = shapes.find((s) => s.properties.name === MAP_NAMES[country]);
    const d = 0.08;
    const near = [[0, 0], [d, 0], [-d, 0], [0, d], [0, -d], [d, d], [-d, -d], [d, -d], [-d, d]].some(([dy, dx]) => inShape([lng + dx, lat + dy], shape.geometry));
    if (!near) wrong.push(`${file} (${country}) ${lat}, ${lng}`);
  }
  assert.deepEqual(wrong, []);
});

test("no university is listed twice", () => {
  const dir = "App/Frontend/content/universities";
  const ids = readdirSync(dir).filter((f) => f.endsWith(".yaml")).map((f) => readFileSync(`${dir}/${f}`, "utf8").match(/^wikidata:\s*"(.*)"$/m)?.[1]).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length);
});

test("the same name in two countries stays two campuses", () => {
  const src = readFileSync("scripts/add-universities.mjs", "utf8");
  assert.match(src, /nameKey\(u\.name\) === key && u\.country === country/);
});
