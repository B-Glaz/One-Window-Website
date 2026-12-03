// Keeps the YouTube subscription alive. The hub's subscriptions expire after about 10 days,
// so a daily Vercel cron (vercel.json) asks it to renew. This does not refresh any content.
// No settings needed: Vercel provides the site address. Calling it more often is harmless.
import { testimonialsChannelTopic } from "../../../lib/content/youtube-playlist";

const hub = "https://pubsubhubbub.appspot.com/subscribe";

export async function GET(request: Request) {
  // Optional: if CRON_SECRET is set in Vercel, only Vercel's cron (which sends it) may call this.
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && request.headers.get("authorization") !== `Bearer ${cronSecret}`) return new Response(null, { status: 401 });

  const host = process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : new URL(request.url).origin);
  const form = new URLSearchParams({
    "hub.mode": "subscribe",
    "hub.topic": testimonialsChannelTopic,
    "hub.callback": new URL("/api/youtube-websub", host).toString(),
    "hub.lease_seconds": String(10 * 24 * 60 * 60),
    "hub.verify": "async",
  });
  const secret = process.env.YOUTUBE_WEBSUB_SECRET;
  if (secret) form.set("hub.secret", secret);

  const response = await fetch(hub, { method: "POST", body: form, signal: AbortSignal.timeout(10_000) });
  return Response.json({ hubStatus: response.status, callback: form.get("hub.callback") }, { status: response.ok ? 200 : 502 });
}
