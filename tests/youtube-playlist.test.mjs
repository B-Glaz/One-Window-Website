// How the "Voice of Success" playlist becomes video stories.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mergeVideoStories, parsePlaylistFeed, storyFromTitle, summaryFromDescription } from "../App/Frontend/app/lib/content/youtube-playlist.ts";

const entry = (id, title, published, description = "") =>
  `<entry><yt:videoId>${id}</yt:videoId><title>${title}</title><published>${published}</published><media:group><media:description>${description}</media:description></media:group></entry>`;

test("reads id, title, date and description from the feed and decodes entities", () => {
  const [video] = parsePlaylistFeed(`<feed>${entry("UA9wYg2NrVQ", "A &amp; B", "2026-01-31T00:30:34+00:00", "Hi &lt;3")}</feed>`);
  assert.deepEqual(video, { id: "UA9wYg2NrVQ", title: "A & B", published: "2026-01-31T00:30:34+00:00", description: "Hi <3" });
});

test("pulls the student and university out of the playlist's title styles", () => {
  assert.deepEqual(storyFromTitle("Ashish Saraf BU Admission Story | How He Got Into Boston University, Massachusetts | One Window"), { name: "Ashish Saraf", outcome: "Boston University, Massachusetts" });
  assert.deepEqual(storyFromTitle("Shiven Kotha’s ANU Admission Story | How He Got Into Australian National University | One Window"), { name: "Shiven Kotha", outcome: "Australian National University" });
  assert.deepEqual(storyFromTitle("How Yeshwanth Got Into Arizona State University with One Windows Help | Voice of Success"), { name: "Yeshwanth", outcome: "Arizona State University" });
});

test("summary keeps real sentences and drops links, emoji and calls to subscribe", () => {
  const text = "✨ Meet Ashish Saraf — one of our successful students who got into Boston University!\n\nVisit our website : https://onewindow.co/\n🔔 Don’t forget to like, share, and subscribe for more real student stories!";
  assert.equal(summaryFromDescription(text), "Meet Ashish Saraf — one of our successful students who got into Boston University!");
});

test("newest playlist video comes first; written text wins; old editor entries follow", () => {
  const written = [
    { name: "Ashish", outcome: "BU", summary: "Written.", trustLine: "T", video: "https://youtu.be/UA9wYg2NrVQ?si=x" },
    { name: "Old", outcome: "X", summary: "S", trustLine: "T", video: "https://youtu.be/AAAAAAAAAAA" },
  ];
  const playlist = [
    { id: "UA9wYg2NrVQ", title: "Ashish", description: "", published: "2026-01-31T00:00:00Z" },
    { id: "NEWVIDEO123", title: "Riya Sancheti Admission Story | How She Got Into Columbia University | One Window", description: "", published: "2026-11-01T00:00:00Z" },
  ];
  const merged = mergeVideoStories(playlist, written);
  assert.deepEqual(merged.map((story) => story.name), ["Riya Sancheti", "Ashish", "Old"]);
  assert.equal(merged[0].video, "https://youtu.be/NEWVIDEO123");
  assert.equal(merged[1].summary, "Written.");
});
