// Country guides for /countries/<slug>. Edit them at /keystatic under "Country guides" (run `npm run admin`).
import guides from "./generated/countries.json" with { type: "json" };
import type { CountryGuide } from "./source.ts";

export type { CountryGuide } from "./source.ts";
export type { GuideItem, GuideSection, Fact, Part, RichText } from "./country-guide.ts";

const all = guides as unknown as CountryGuide[];

export function getCountryGuide(slug: string): CountryGuide {
  const guide = all.find((item) => item.slug === slug);
  if (!guide) throw new Error(`No country guide at content/countries/${slug}.mdoc`);
  return guide;
}
