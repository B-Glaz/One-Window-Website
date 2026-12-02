// Universities our students have been admitted to. Edit at /keystatic → "Universities (map & logos)".
// Add a batch with: node scripts/add-universities.mjs <list>
import data from "./generated/universities.json" with { type: "json" };
import type { University } from "./source.ts";

export type { University } from "./source.ts";

const all = data as University[];

export const getUniversities = (): University[] => all;

/** The homepage scroller: universities ticked "featured", else the 15 best-ranked. */
export function getScrollerUniversities(count = 15): University[] {
  const featured = all.filter((u) => u.featured);
  return (featured.length ? featured : all).slice(0, count);
}

export const getUniversitiesIn = (country: string): University[] => all.filter((u) => u.country === country);
