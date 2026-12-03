// Reads the "Voice of Success" YouTube playlist and turns its videos into video stories.
// Pure functions only (no Next.js imports) so they can be unit tested.
// The site refreshes this list only when YouTube pings app/api/youtube-websub (see docs/YOUTUBE-TESTIMONIALS.md).
import type { VideoStory } from "./source.ts";

export const testimonialsPlaylistId = "PLK4EoDtq5jiIE68Wiejro7ypmtVEhp2b3";
export const testimonialsChannelId = "UCOZZZA-aXuyir3i_iSJKsFg";
export const testimonialsFeedUrl = `https://www.youtube.com/feeds/videos.xml?playlist_id=${testimonialsPlaylistId}`;
export const testimonialsChannelTopic = `https://www.youtube.com/xml/feeds/videos.xml?channel_id=${testimonialsChannelId}`;
/** Cache tag on the playlist fetch; the webhook revalidates it. */
export const testimonialsCacheTag = "video-stories";

export type PlaylistVideo = { id: string; title: string; description: string; published: string };

const decode = (text: string) =>
  text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&");

const tag = (xml: string, name: string) => {
  const match = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return match ? decode(match[1].trim()) : "";
};

/** The videos in a YouTube playlist Atom feed. The feed holds the 15 most recent. */
export function parsePlaylistFeed(xml: string): PlaylistVideo[] {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map(([, entry]) => ({
      id: tag(entry, "yt:videoId"),
      title: tag(entry, "title"),
      description: tag(entry, "media:description"),
      published: tag(entry, "published"),
    }))
    .filter((video) => /^[\w-]{11}$/.test(video.id));
}

/** "Ashish Saraf BU Admission Story | How He Got Into Boston University, Massachusetts | One Window" */
export function storyFromTitle(title: string): { name: string; outcome: string } {
  const parts = title.split("|").map((part) => part.trim()).filter((part) => !/^one window$/i.test(part) && !/^voice of success$/i.test(part));
  const first = parts[0] ?? title;
  const name =
    first
      .replace(/[’']s\b.*$/i, "")
      .replace(/\b(?:[A-Z]{2,5}\s+)?admission story\b.*$/i, "")
      .replace(/\s+got into\b.*$/i, "")
      .replace(/^how\s+/i, "")
      .trim() || first;
  const into = title.match(/got into\s+(.+?)(?:\s+with\b|\s*\||$)/i);
  const outcome = into ? into[1].trim() : parts[1] ?? "";
  return { name, outcome };
}

/** The first one or two real sentences of a description: no links, handles, emoji or calls to subscribe. */
export function summaryFromDescription(description: string, limit = 190): string {
  const lines = description
    .split(/\n+/)
    .map((line) => line.replace(/https?:\/\/\S+/g, "").replace(/[\p{Extended_Pictographic}️]/gu, "").replace(/\s+/g, " ").trim())
    .filter((line) => line.length > 30 && !/subscribe|instagram|visit\s+our|dm us|website\s*:/i.test(line));
  let summary = "";
  for (const line of lines) {
    const next = summary ? `${summary} ${line}` : line;
    if (next.length > limit) break;
    summary = next;
  }
  if (!summary && lines[0]) summary = `${lines[0].slice(0, limit - 1).replace(/\s+\S*$/, "")}…`;
  return summary;
}

const videoId = (url: string) => url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? "";

/**
 * The playlist decides what is new and puts the newest first. A video that has an entry in the
 * editor (/keystatic → Video stories) keeps its hand-written text; a new one uses its YouTube
 * title and description until someone writes it. Editor entries no longer in the feed follow.
 */
export function mergeVideoStories(playlist: PlaylistVideo[], written: VideoStory[]): VideoStory[] {
  const byId = new Map(written.map((story) => [videoId(story.video), story]));
  const newestFirst = [...playlist].sort((a, b) => b.published.localeCompare(a.published));
  const fromPlaylist = newestFirst.map((video): VideoStory => {
    const story = byId.get(video.id);
    if (story) return story;
    const { name, outcome } = storyFromTitle(video.title);
    return {
      name,
      outcome,
      summary: summaryFromDescription(video.description),
      trustLine: `Watch ${name.split(" ")[0]}'s story`,
      video: `https://youtu.be/${video.id}`,
    };
  });
  const shown = new Set(newestFirst.map((video) => video.id));
  return [...fromPlaylist, ...written.filter((story) => !shown.has(videoId(story.video)))];
}
