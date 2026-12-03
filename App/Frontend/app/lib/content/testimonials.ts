// Video stories for the website. Edit them at /keystatic under "Video stories" (run `npm run admin`).
import stories from "./generated/video-stories.json" with { type: "json" };
import type { VideoStory } from "./source.ts";

export type { VideoStory } from "./source.ts";

export function getTestimonials(): VideoStory[] {
  return stories;
}
