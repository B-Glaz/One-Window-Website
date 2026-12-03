// Keeps the YouTube subscription alive. The hub's subscriptions expire after about 10 days,
// so a daily Vercel cron (vercel.json) asks it to renew. This does not refresh any content.
import { testimonialsChannelTopic } from "../../../lib/content/youtube-playlist";

const hub = "https://pubsubhubbub.appspot.com/subscribe";

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  const secret = process.env.YOUTUBE_WEBSUB_SECRET;
  const site = process.env.SITE_URL;
  if (!cronSecret || request.headers.get("authorization") !== `Bearer ${cronSecret}`) return new Response(null, { status: 401 });
  if (!secret || !site) return Response.json({ error: { code: "websub_not_configured" } }, { status: 500 });

  const response = await fetch(hub, {
    method: "POST",
    body: new URLSearchParams({
      "hub.mode": "subscribe",
      "hub.topic": testimonialsChannelTopic,
      "hub.callback": new URL("/api/youtube-websub", site).toString(),
      "hub.secret": secret,
      "hub.lease_seconds": String(10 * 24 * 60 * 60),
      "hub.verify": "async",
    }),
    signal: AbortSignal.timeout(10_000),
  });
  return Response.json({ hubStatus: response.status }, { status: response.ok ? 200 : 502 });
}
