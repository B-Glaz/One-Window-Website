// Shared rules for the university list: country matching, pin sanity checks, duplicate detection.

// Site country pages and rough borders used to sanity-check every pin (lat range, lng range).
export const COUNTRIES = {
  usa: { names: ["united states", "usa", "us", "united states of america", "america"], lat: [24.3, 49.5], lng: [-125, -66.8] },
  uk: { names: ["united kingdom", "uk", "england", "scotland", "wales", "great britain", "britain"], lat: [49.8, 60.9], lng: [-8.7, 1.9] },
  canada: { names: ["canada"], lat: [41.6, 70], lng: [-141, -52.5] },
  australia: { names: ["australia"], lat: [-43.8, -10.5], lng: [112.9, 154] },
  "new-zealand": { names: ["new zealand"], lat: [-47.4, -34.3], lng: [166.3, 178.7] },
  ireland: { names: ["ireland", "republic of ireland"], lat: [51.3, 55.5], lng: [-10.7, -5.9] },
  germany: { names: ["germany"], lat: [47.2, 55.1], lng: [5.8, 15.1] },
  france: { names: ["france"], lat: [41.3, 51.2], lng: [-5.2, 9.7] },
  netherlands: { names: ["netherlands", "netherland", "the netherlands", "holland"], lat: [50.7, 53.6], lng: [3.3, 7.3] },
  italy: { names: ["italy"], lat: [36.6, 47.1], lng: [6.6, 18.6] },
  spain: { names: ["spain"], lat: [27.6, 43.9], lng: [-18.2, 4.4] },
  switzerland: { names: ["switzerland"], lat: [45.8, 47.9], lng: [5.9, 10.5] },
  sweden: { names: ["sweden"], lat: [55.3, 69.1], lng: [11, 24.2] },
  denmark: { names: ["denmark"], lat: [54.5, 57.8], lng: [8, 15.2] },
  luxembourg: { names: ["luxembourg"], lat: [49.4, 50.2], lng: [5.7, 6.6] },
  malta: { names: ["malta"], lat: [35.8, 36.1], lng: [14.1, 14.6] },
  singapore: { names: ["singapore"], lat: [1.15, 1.48], lng: [103.6, 104.1] },
  "hong-kong": { names: ["hong kong", "hong kong sar", "hong kong sar, china"], lat: [22.15, 22.57], lng: [113.8, 114.45] },
  dubai: { names: ["dubai", "uae", "united arab emirates"], lat: [24.6, 25.4], lng: [54.8, 55.7] },
};

export const countrySlug = (raw) => {
  const key = raw.toLowerCase().trim();
  return Object.entries(COUNTRIES).find(([slug, c]) => slug === key || c.names.includes(key))?.[0] ?? null;
};

export const inCountry = (slug, lat, lng) => {
  const c = COUNTRIES[slug];
  return Boolean(c) && lat >= c.lat[0] && lat <= c.lat[1] && lng >= c.lng[0] && lng <= c.lng[1];
};

/** Name used to spot duplicates: "The University of Sydney" ≡ "University of Sydney". */
export const nameKey = (name) =>
  name.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/\bthe\b/g, "").replace(/[^a-z0-9]+/g, " ").trim();

export const slugify = (name) => nameKey(name).replace(/ /g, "-");

