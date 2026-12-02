// Builds the university world map from Natural Earth data (world-atlas, dev-only):
//   public/maps/world-dots.svg                  the dotted land, drawn once, cached by browsers
//   app/lib/content/generated/world-map.json    projection + outlines of our countries
// Pins use project() from app/lib/map-projection.ts, the same maths as the dots, so they line up exactly.
// Usage: node scripts/build-world-map.mjs   (runs inside scripts/build-content.mjs)
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { feature } from "topojson-client";
import { MAP, project } from "../App/Frontend/app/lib/map-projection.ts";

const require = createRequire(import.meta.url);
const land = require("world-atlas/land-110m.json");
const countries = require("world-atlas/countries-50m.json");

// Site country pages → names in the map data.
const SITE_COUNTRIES = {
  usa: "United States of America", uk: "United Kingdom", canada: "Canada", australia: "Australia",
  "new-zealand": "New Zealand", ireland: "Ireland", germany: "Germany", france: "France",
  netherlands: "Netherlands", italy: "Italy", spain: "Spain", switzerland: "Switzerland", sweden: "Sweden",
  denmark: "Denmark", luxembourg: "Luxembourg", malta: "Malta", singapore: "Singapore",
  "hong-kong": "Hong Kong", dubai: "United Arab Emirates",
};

// ── Land dots ────────────────────────────────────────────────────────
const rings = feature(land, land.objects.land).features.flatMap((f) =>
  f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates,
);
const inRing = ([x, y], ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const onLand = (pt) => rings.some(([outer, ...holes]) => inRing(pt, outer) && !holes.some((h) => inRing(pt, h)));

const STEP = 1.5; // degrees between dots
const dots = [];
for (let lat = MAP.north - STEP / 2; lat > MAP.south; lat -= STEP) {
  for (let lng = -180 + STEP / 2; lng < 180; lng += STEP) {
    if (onLand([lng, lat])) dots.push(project(lat, lng));
  }
}
// One <path> of round zero-length strokes: thousands of dots, a single element (fast on phones).
const dotPath = dots.map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}h0`).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAP.width} ${MAP.height}"><path d="${dotPath}" stroke="#9fc4ef" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>`;
mkdirSync("App/Frontend/public/maps", { recursive: true });
writeFileSync("App/Frontend/public/maps/world-dots.svg", svg);

// ── Country outlines (for hover and highlight) ───────────────────────
const shapes = feature(countries, countries.objects.countries).features;
const toPath = (geometry) =>
  (geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates)
    .flatMap((poly) => poly)
    .map((ring) => {
      const pts = ring.map(([lng, lat]) => project(lat, lng));
      // drop points closer than 0.6px to keep the file small
      const kept = pts.filter((p, i) => i === 0 || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 0.6);
      return `M${kept.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;
    })
    .join("");
const outlines = Object.fromEntries(
  Object.entries(SITE_COUNTRIES).map(([slug, name]) => {
    const shape = shapes.find((s) => s.properties.name === name);
    if (!shape) throw new Error(`Map data has no country called "${name}"`);
    return [slug, toPath(shape.geometry)];
  }),
);

// A version stamp so browsers never keep an old dots image that no longer matches the map.
const version = createHash("sha1").update(svg).digest("hex").slice(0, 10);
writeFileSync("App/Frontend/app/lib/content/generated/world-map.json", JSON.stringify({ ...MAP, outlines, dots: `/maps/world-dots.svg?v=${version}` }));
console.log(`[map] ${dots.length} land dots, ${Object.keys(outlines).length} country outlines`);
