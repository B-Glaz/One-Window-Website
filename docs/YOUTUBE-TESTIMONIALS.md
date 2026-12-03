# Video testimonials from the YouTube playlist

The video stories on the home page and on /about/oursuccess come from the
**Voice of Success** playlist:
https://www.youtube.com/playlist?list=PLK4EoDtq5jiIE68Wiejro7ypmtVEhp2b3

## How it works

- The newest video in the playlist is shown first.
- If a video has an entry at `/keystatic` → **Video stories** (matched by its YouTube link), that entry's
  name, outcome, summary and button text are used.
- A new video without an entry uses the student's name and university from its YouTube title, and the
  first sentences of its YouTube description. Add an entry in the editor any time to replace that text.
- The site does **not** keep checking YouTube. It reads the playlist once and caches it. When the One Window
  channel publishes a video, YouTube pings `/api/youtube-websub`; the site checks the ping's signature and
  re-reads the playlist on the next visit.
- If YouTube can't be reached, the site shows the editor's list instead.

Code: `App/Frontend/app/lib/content/youtube-playlist.ts` (reading and merging),
`App/Frontend/app/lib/content/testimonials.ts` (cache), `App/Frontend/app/api/youtube-websub/` (ping and renewal).
Tests: `tests/youtube-playlist.test.mjs`.

## Limits

- YouTube only pings when the **channel publishes or edits a video**, not when an existing video is added to the
  playlist. If you add an older video to the playlist, it appears at the next upload or the next deploy.
- If a video is added to the playlist some time after it's published, the ping may arrive before it's in the
  playlist. It then appears at the next upload or deploy.
- YouTube's playlist feed lists the 15 most recent videos. Older ones stay visible through their editor entries.

## One-time setup on Vercel (not done yet)

1. In Vercel → Project → Settings → Environment Variables (Production), add:
   - `SITE_URL`: the live site address, for example `https://onewindow.co`
   - `YOUTUBE_WEBSUB_SECRET`: a long random string (for example the output of `openssl rand -hex 32`)
   - `CRON_SECRET`: another long random string (Vercel sends it to the cron route automatically)
2. Deploy. `vercel.json` runs `/api/youtube-websub/renew` once a day. YouTube's subscription lasts about 10 days,
   so this daily call keeps it renewed. It does not refresh content.
3. To start right away instead of waiting for the first cron, open the renew route once with the cron secret:
   `curl -H "Authorization: Bearer <CRON_SECRET>" https://<site>/api/youtube-websub/renew`
   A `{"hubStatus":202}` response means YouTube accepted the subscription.
