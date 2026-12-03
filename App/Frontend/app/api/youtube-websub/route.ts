// YouTube → website ping for new testimonial videos (WebSub / PubSubHubbub).
// GET: the hub confirms our subscription by asking us to echo a challenge.
// POST: the hub tells us the channel published or changed a video; we check the signature,
//       then mark the cached playlist stale so the next visit re-reads it once.
// Setup and renewal: docs/YOUTUBE-TESTIMONIALS.md.
import { revalidateTag } from "next/cache";
import { testimonialsCacheTag, testimonialsChannelTopic } from "../../lib/content/youtube-playlist";

const secret = () => process.env.YOUTUBE_WEBSUB_SECRET ?? "";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const mode = params.get("hub.mode");
  const challenge = params.get("hub.challenge");
  if (!challenge || params.get("hub.topic") !== testimonialsChannelTopic || (mode !== "subscribe" && mode !== "unsubscribe")) {
    return new Response("Not found", { status: 404 });
  }
  return new Response(challenge, { status: 200, headers: { "content-type": "text/plain" } });
}

async function signatureMatches(body: string, header: string | null) {
  const key = secret();
  // Optional hardening: without a secret, any ping is accepted. That is low-risk: a ping only
  // makes the next visit re-read the public playlist once.
  if (!key) return true;
  if (!header?.startsWith("sha1=")) return false;
  const cryptoKey = await crypto.subtle.importKey("raw", new TextEncoder().encode(key), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const digest = new Uint8Array(await crypto.subtle.sign("HMAC", cryptoKey, new TextEncoder().encode(body)));
  const expected = [...digest].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const given = header.slice(5).toLowerCase();
  if (given.length !== expected.length) return false;
  let difference = 0;
  for (let i = 0; i < expected.length; i += 1) difference |= expected.charCodeAt(i) ^ given.charCodeAt(i);
  return difference === 0;
}

export async function POST(request: Request) {
  const body = await request.text();
  if (body.length > 64_000) return new Response(null, { status: 413 });
  // The hub ignores our status code for retries, so an unsigned or foreign ping is simply dropped.
  if (!(await signatureMatches(body, request.headers.get("x-hub-signature")))) return new Response(null, { status: 204 });
  revalidateTag(testimonialsCacheTag, { expire: 0 });
  return new Response(null, { status: 204 });
}
