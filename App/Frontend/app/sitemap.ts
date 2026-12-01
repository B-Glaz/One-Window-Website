import type { MetadataRoute } from "next";
import routes from "./lib/content/generated/routes.json" with { type: "json" };
import { siteUrl } from "./lib/site";

/** Every public page and article. The list is rebuilt by scripts/build-content.mjs. */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route === "/" ? "" : route}`,
    changeFrequency: route.startsWith("/blog/") ? "monthly" : "weekly",
    priority: route === "/" ? 1 : route.startsWith("/countries/") ? 0.8 : 0.6,
  }));
}
