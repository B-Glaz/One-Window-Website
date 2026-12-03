// Video stories for the website.
// • New videos come from the "Voice of Success" YouTube playlist, newest first.
// • Their text can be written or improved at /keystatic under "Video stories" (run `npm run admin`).
// The playlist is fetched once and cached; it is re-read only when YouTube pings
// app/api/youtube-websub after a new upload. If YouTube cannot be reached, the editor's list is shown.
import stories from "./generated/video-stories.json" with { type: "json" };
import type { VideoStory } from "./source.ts";
import { mergeVideoStories, parsePlaylistFeed, testimonialsCacheTag, testimonialsFeedUrl } from "./youtube-playlist.ts";

export type { VideoStory } from "./source.ts";

export async function getTestimonials(): Promise<VideoStory[]> {
  try {
    const response = await fetch(testimonialsFeedUrl, {
      next: { tags: [testimonialsCacheTag] },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return stories;
    const playlist = parsePlaylistFeed(await response.text());
    return playlist.length ? mergeVideoStories(playlist, stories) : stories;
  } catch {
    return stories;
  }
}
