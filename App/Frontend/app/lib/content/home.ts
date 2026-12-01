// Homepage text and lists. Edit them at /keystatic under "Homepage" (run `npm run admin`).
import home from "./generated/home.json" with { type: "json" };
import type { HomeContent } from "./source.ts";

export type { HomeContent } from "./source.ts";

export function getHomeContent(): HomeContent {
  return home;
}
