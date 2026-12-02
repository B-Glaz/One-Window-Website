// Universities our students have been admitted to. Edit at /keystatic → "Universities (map & logos)".
// Add a batch with: node scripts/add-universities.mjs <list>
import data from "./generated/universities.json" with { type: "json" };
import type { University } from "./source.ts";

export type { University } from "./source.ts";

const raw = data as University[];
// A campus without its own logo uses its parent university's (e.g. Heriot-Watt Dubai ← Heriot-Watt UK).
const baseName = (name: string) => name.split(",")[0].toLowerCase().replace(/\s+(dubai|singapore|london)$/, "").trim();
const logoByName = new Map(raw.filter((u) => u.logo).map((u) => [baseName(u.name), u.logo]));
const all: University[] = raw.map((u) => (u.logo ? u : { ...u, logo: logoByName.get(baseName(u.name)) ?? "" }));

export const getUniversities = (): University[] => all;

/** The homepage scroller: universities ticked "featured", else the 15 best-ranked. */
export function getScrollerUniversities(count = 15): University[] {
  const featured = all.filter((u) => u.featured);
  return (featured.length ? featured : all).slice(0, count);
}

export const getUniversitiesIn = (country: string): University[] => all.filter((u) => u.country === country);

const key = (name: string) =>
  name.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/\bthe\b/g, "").replace(/\([^)]*\)/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
const PLACE: Record<string, string> = { dubai: "Dubai", singapore: "Singapore", "hong-kong": "Hong Kong", uk: "London" };
// Each university answers to: its full name, the part before a comma ("Trinity College Dublin"),
// and its campus form ("University of Birmingham Dubai", "University of Wollongong in Dubai").
const byKey = new Map<string, University>();
for (const u of all) {
  const short = u.name.split(",")[0];
  const place = PLACE[u.country];
  const forms = [u.name, short, ...(place ? [`${short} ${place}`, `${short} in ${place}`] : [])];
  for (const form of forms) if (!byKey.has(key(form))) byKey.set(key(form), u);
}

/**
 * The university a piece of guide text names, if it is in our list — e.g. "University of Birmingham Dubai"
 * or "National University of Singapore (NUS)". Used to show its logo next to the name. Only exact names match.
 */
export function findUniversity(text: string): University | null {
  const k = key(text.split(":")[0]);
  return k.length > 5 ? byKey.get(k) ?? null : null;
}
