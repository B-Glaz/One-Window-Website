# Running the website

How the live site is built, checked and watched. Hosting is Cloudflare Workers (`wrangler.jsonc`).

## Before every deploy

```powershell
npm run check
```

One command runs everything: type check, lint, build, tests against the built site, every link and
file on every page, and Lighthouse on a home, country and blog page. It ends with
`All checks passed` or names what failed. Deploy only after it passes:

```powershell
npm run deploy:cloudflare
```

The lead-form tests show `NOT RUN` until the D1 database exists (see `wrangler.jsonc`).

## What the build does on its own

- **Shrinks photos.** Any used JPG/PNG/WebP over 150 KB becomes AVIF and its references are updated
  (`scripts/optimize-images.mjs`). A photo still over 400 KB stops the build and is named.
- **Saves every page as a static file** with redirects in `_redirects` and the 404 page as
  `404.html` (`scripts/prerender-pages.mjs`). The Worker only runs for `/api` and `/keystatic`.
- **Size limits.** A page over 450 KB of HTML or 60 script files stops the build.
- **Link previews.** Pages whose share image is AVIF/WebP get a 1200×630 JPG copy in `/og/`.

## Uptime monitoring (free, set up once)

Use UptimeRobot (uptimerobot.com, free plan) or Better Stack. Create three monitors, checked every
5 minutes, alerting your email or phone:

| Monitor | Type | Address | Alert when |
|---|---|---|---|
| Homepage | HTTP(s) | `https://onewindow.co.in/` | not 200 |
| Consultation page | Keyword | `https://onewindow.co.in/` | the page does not contain `consultation` |
| Form provider | HTTP(s) | `https://forms.zohopublic.in/` | not 200 |

In Cloudflare also add **Notifications → Add → Workers usage** so a traffic spike is visible early.

## Content to review (not changed by developers)

These approved posts have a year in the title that may now read as out of date. Review the content
and title in Keystatic:

- 2023 Guide to apply for WSU:Digital Badge Program [Latest Guide 2023]
- 9+ Cheapest Countries for Indian Students to Study Abroad-2022 list
- Silver Scholarship Programs for Indian Students to Study Abroad – 2022
- Study Abroad Scholarships and Grants to Apply for in 2022

## Automatic check on GitHub

`.github/workflows/site-check.yml` runs `npm run check` on every pull request and every push to
`main` (docs-only changes skipped). A red cross on a commit means: don't deploy it. It uses no
secrets and deploys nothing. Each run takes roughly 10–15 minutes of GitHub Actions time; a newer
push cancels a run still going for the same branch.
