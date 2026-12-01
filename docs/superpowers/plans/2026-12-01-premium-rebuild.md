# Premium Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the One Window site premium (motion system, animated icons, aperture signature, micro-details, easter eggs) while cutting duplicated code and moving all routine content into files a non-coder edits through `/keystatic`.

**Architecture:** Content moves from TypeScript literals into `App/Frontend/content/**` (Markdoc + YAML) defined once in `keystatic.config.ts`; server components read it through `app/lib/content/*`. Styling moves to tokens (`app/styles/tokens.css`) + co-located CSS modules; one icon component and one motion vocabulary replace per-page effects.

**Tech Stack:** Next 16 (prod build on Vercel) / vinext (local dev), React 19, TypeScript strict, CSS modules, lucide-react, Keystatic, Pagefind + cmdk, `node --test` (Node 24 strips TS types natively).

**Spec:** `docs/superpowers/specs/2026-12-01-premium-rebuild-design.md`

## Global Constraints

- No URL of an existing page changes; new routes only: `/keystatic`, `/api/keystatic/*`, `/countries/compare`, `/sitemap.xml`, `/robots.txt`.
- No new public claims, statistics or testimonials. Easter-egg and away-tab copy is approved new copy.
- Every animation reads motion tokens and is disabled/instant under `prefers-reduced-motion: reduce`.
- Easter eggs never run while focus is inside a `form` or `iframe`, and send no analytics.
- No personal data in URLs, logs or analytics.
- Allowed new dependencies only: `@keystatic/core`, `@keystatic/next`, `@markdoc/markdoc`, `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/figtree`.
- Colour tokens: navy #143369, blue #0c71c3, sky #2ea3f2, pale #f1f6ff, ink #111827, coral #ff9784 (easter eggs only).
- Radius tokens: frame 32px, panel 20px, control 12px, chip 999px; nested radii follow `innerRadius` (spec § Corner radii).
- Motion tokens: `--dur-1: 120ms`, `--dur-2: 220ms`, `--dur-3: 420ms`, `--dur-4: 700ms`, `--ease-out-soft: cubic-bezier(.22,1,.36,1)`, `--ease-spring: cubic-bezier(.34,1.56,.64,1)`, `--stagger: 40ms`.
- Type: Bricolage Grotesque (display), Figtree (body/interface); scale 17/21/27/33/42/52/66px; body line-height 1.6; measure ≤ 68ch.
- Every task ends with `npm run typecheck`, `npm run lint` (0 errors) and `npm test` passing, then a commit on branch `premium-rebuild`.

## Review Focus

1. A blog article with an image, bullets and subsections must render identical text after migration → parity test in Task 4.
2. A country landing page must keep every heading, link and form after template consolidation → parity test in Task 6.
3. Keyboard-only and reduced-motion visitors must reach every link with no animation blocking content → axe + reduced-motion check in Task 9 and Task 15.
4. Typing the Konami code or clicking the logo while filling the form must not trigger an easter egg → test in Task 11.
5. A non-coder saving an article with an empty title or missing image must get a field error, not a broken page → Keystatic `validation` + reader test in Task 4.

---

### Task 1: Branch, tokens and radius function

**Files:**
- Create: `App/Frontend/app/styles/tokens.css`, `App/Frontend/app/lib/inner-radius.ts`, `tests/inner-radius.test.mjs`
- Modify: `App/Frontend/app/globals.css:1-60` (import tokens, remove duplicated `:root` values)

**Interfaces:**
- Produces: `innerRadius(outer: number, border?: number, padding?: number, own?: number): number`; CSS vars from Global Constraints; utility class `.nest` with inputs `--r-parent`, `--d`, `--r-own`, output `--r`.

- [ ] Step 1: `git switch -c premium-rebuild`
- [ ] Step 2: Write `tests/inner-radius.test.mjs` asserting `innerRadius(16,0,4)===12`, `innerRadius(12,0,4)===8`, `innerRadius(12,1,4)===7`, `innerRadius(12,0,8)===6`, `innerRadius(12,0,24,10)===10`, `innerRadius(12,0,12,10)===10`.
- [ ] Step 3: `npm test` → FAIL (module not found).
- [ ] Step 4: Implement per spec; write `tokens.css` (colour, type scale, spacing, radius, motion, dark-mode overrides kept from current `globals.css`) and `.nest` per spec CSS.
- [ ] Step 5: `npm test` → PASS; dev server shows no visual change. Commit `feat: design tokens and concentric radius rule`.

### Task 2: Fonts that actually load

**Files:** Modify `App/Frontend/app/layout.tsx`, `tokens.css`, `globals.css:3-6` (delete Montserrat `@font-face`); delete `App/Frontend/public/fonts/montserrat-*.ttf`.

- [ ] Step 1: `npm i @fontsource-variable/bricolage-grotesque @fontsource-variable/figtree`; import both in `layout.tsx`.
- [ ] Step 2: Set `--font-display: "Bricolage Grotesque Variable", system-ui, sans-serif`, `--font-body`/`--font-interface: "Figtree Variable", system-ui, sans-serif`.
- [ ] Step 3: Verify in browser: `[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)` includes both families on `/` and `/countries/usa`. Commit.

### Task 3: Images fade in; form slot holds its space

**Files:** Modify `App/Frontend/app/components/media-image.tsx`, `zoho-contact-form.tsx`; create `app/components/media-image.module.css`.

- [ ] Step 1: `MediaImage` adds `decoding="async"`, a `data-loaded` flag set on `onLoad` (and immediately when `img.complete`), and a pale-to-image fade (`--dur-3`, `--ease-out-soft`) over a `--pale` shimmer background.
- [ ] Step 2: Fix blog cards' empty thumbnails: confirm each `imageUrl` in blog data exists under `public/`; list missing files in the commit message; render the branded fallback instead of a grey box.
- [ ] Step 3: Zoho shell gets `min-height` equal to the loaded form height at 390px and 1440px (measure), plus a skeleton removed on iframe `load`.
- [ ] Step 4: Browser check at 390/1440: no blank band below "Free counselling for you". Commit.

### Task 4: Content folder, Keystatic admin, blog migration

**Files:**
- Create: `App/Frontend/keystatic.config.ts`, `App/Frontend/app/keystatic/[[...params]]/page.tsx`, `App/Frontend/app/api/keystatic/[...params]/route.ts`, `App/Frontend/app/lib/content/blog.ts`, `scripts/migrate-blog.mjs`, `tests/blog-parity.test.mjs`, `App/Frontend/content/blog/<slug>/index.mdoc`
- Modify: `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/page.tsx` (journal section), `package.json` (script `"admin": "next dev App/Frontend"`)
- Delete (after parity passes): `app/blog/blog.ts`, `app/blog/articles.ts`, `app/blog/manual-articles.ts`

**Interfaces:**
- Produces: `getAllArticles(): Promise<BlogArticle[]>` (sorted as today), `getArticle(slug: string): Promise<BlogArticle | null>`; `BlogArticle` keeps today's shape plus `body: Markdoc node`.

- [ ] Step 1 (spike, 30 min cap): install `@keystatic/core @keystatic/next @markdoc/markdoc`; confirm `/keystatic` loads under `npm run admin` and `npm run build` succeeds. If Keystatic fails under Next 16, stop and report; fallback is Decap CMS with `decap-server` local backend.
- [ ] Step 2: Keystatic `blog` collection: `title` (required, ≤120), `tag` (select from existing tags), `published`, `sourceUrl` (url), `image` (image, required, dir `public/images/blog`), `intro` (required), `body` (Markdoc: headings 2–3, paragraphs, lists, links, images only). Storage `local` in dev, `github` when `KEYSTATIC_GITHUB_CLIENT_ID` is set.
- [ ] Step 3: Write `tests/blog-parity.test.mjs`: for every slug in old `blog.ts`, `getArticle(slug)` text (title, intro, every heading, paragraph and bullet in order) equals the old article text. Run → FAIL.
- [ ] Step 4: `scripts/migrate-blog.mjs` writes one `.mdoc` per article (sections → `##`, subsections → `###`). Run it, then implement the reader.
- [ ] Step 5: `npm test` → PASS for all 55; switch pages to the reader; delete old files; build passes; `/blog` and three articles visually unchanged. Commit.

### Task 5: Videos, team, testimonials, home text as editable content

**Files:** Create `content/videos/*.yaml`, `content/team/*.yaml`, `content/testimonials/*.yaml`, `content/site/home.yaml`, `app/lib/content/{videos,team,testimonials,home}.ts`, `app/components/video-embed.tsx`. Modify `app/home/content.ts` (delete moved data), `app/content/testimonials.ts` (delete), consumers.

- [ ] Step 1: Keystatic collections/singletons for each, fields mirroring current data types exactly.
- [ ] Step 2: Move data verbatim; readers return the same types; snapshot test asserts readers equal the old exported arrays.
- [ ] Step 3: `VideoEmbed({ youtubeId, title })`: poster from `i.ytimg.com/vi/<id>/hqdefault.jpg`, play button; iframe (`youtube-nocookie.com`) injected only on click. Commit.

### Task 6: One country landing template

**Files:** Create `app/landingpage/_template/country-landing.tsx`, `country-landing.module.css`, `content/countries/<code>-landing.yaml` for uk, france, malta, usa; `tests/landing-parity.test.mjs`. Modify `app/landingpage/{uk,france,malta,usa}/page.tsx` to one-liners. Delete the four `landing-page-*.tsx` and `*-landing.module.css`.

**Interfaces:** `CountryLanding({ content }: { content: CountryLandingContent })`; `getLandingContent(code: "uk"|"france"|"malta"|"usa")`.

- [ ] Step 1: Before touching code, save rendered text + link hrefs of each landing route to `tests/fixtures/landing-<code>.json` via fetch of the running dev server.
- [ ] Step 2: Parity test compares current render to fixture → PASS (baseline).
- [ ] Step 3: Build the template from the UK page; express real differences (Malta/USA extra sections) as optional typed content blocks, not variant styling.
- [ ] Step 4: Parity test PASS for all four; visual check 390/1440; Keystatic `landing` collection. Commit.

### Task 7: Cut unused and duplicated CSS

**Files:** Create `scripts/css-unused.mjs`; split `globals.css` into `app/styles/{base,layout,navigation,footer,home,country,forms,utilities}.css` imported from `globals.css`.

- [ ] Step 1: `css-unused.mjs` lists class selectors in all CSS whose class token appears in no `.ts/.tsx/.mdoc/.yaml` file under `App/Frontend`; prints count and list.
- [ ] Step 2: Delete listed selectors except names built dynamically (grep for template literals with `className={\``); re-run → 0.
- [ ] Step 3: Split by section; replace hard-coded radii/durations/easings with tokens; nested radii use `.nest`.
- [ ] Step 4: Build passes; screenshot comparison of `/`, `/countries/usa`, `/premium`, `/blog`, `/about/ourstory` at 1440 shows no unintended change. Report line counts before/after. Commit.

### Task 8: Animated icon system

**Files:** Create `app/components/icon/icon.tsx`, `icon.module.css`, `tests/icon.test.mjs`. Modify shared components (`navigation`, `footer`, `country-orbit`, `student-testimonials`) and landing template to use it.

**Interfaces:** `Icon({ name: IconName, motion?: "hover" | "enter" | "loop" | "none", size?: number, label?: string })`; `IconName` is a union of the lucide icons used on the site; decorative when `label` is absent (`aria-hidden`).

- [ ] Step 1: Test: every `IconName` maps to a lucide component and a motion recipe (recipe may be `"nudge"` default).
- [ ] Step 2: Recipes (CSS, transform/opacity/stroke-dashoffset only): `globe` turn 20°, `plane` trace along path + return, `check` stroke draw, `arrow` nudge 3px with `--ease-spring`, `chevron` → close morph, `calendar` page flip, `phone` ring wiggle, `mail` flap open, `graduation-cap` toss, `search` lens pulse. Hover recipes trigger on the closest `a,button` hover/focus-visible.
- [ ] Step 3: Replace direct lucide imports in shared components; `motion="none"` under reduced motion. Commit.

### Task 9: Aperture signature and design-pass removals

**Files:** Create `app/components/aperture/aperture.tsx`, `aperture.module.css`, `app/components/view-transitions.tsx`. Modify `country-orbit.tsx` (hero), `theme-toggle.tsx`, `page.tsx`, `globals.css` (`.reveal`).

- [ ] Step 1: Page navigation uses `document.startViewTransition` (feature-detected) with a rounded-window clip-path expanding from the clicked link; skipped under reduced motion.
- [ ] Step 2: Hero image reveals through `Aperture` once on load (`--dur-4`); theme toggle uses a circular clip from the button centre.
- [ ] Step 3: Hero headline single colour (remove gradient span); remove `.reveal` animations except hero; remove "01/02" on profile-evaluation cards; remove typed `→` from link text (arrow `Icon` on hover instead).
- [ ] Step 4: axe on `/` and `/countries/usa`: 0 serious/critical. Commit.

### Task 10: Micro-details

**Files:** Create `app/components/details/{count-up.tsx,nav-scroll.ts,reading-progress.tsx,pointer-light.ts,magnetic.ts,away-title.ts}`; `app/styles/print.css`.

- [ ] Step 1: `text-wrap: balance` (h1–h3), `pretty` (p); `font-variant-numeric: tabular-nums` on stats; `CountUp({ to, suffix })` runs once on first view, instant under reduced motion, real number in markup for SEO.
- [ ] Step 2: Nav hides on scroll down > 80px, returns on scroll up; never hides while a dropdown is open or focus is inside nav.
- [ ] Step 3: Reading progress line (`--sky`, 2px) on blog articles; pointer light on glass cards (`pointer: fine` only); magnetic primary CTA (max 4px); animated focus rings; branded scrollbar, `::selection`, `caret-color`.
- [ ] Step 4: Away-tab title (approved copy) restores on return; print stylesheet for articles (no nav/footer/forms, URLs after links). Commit.

### Task 11: Easter eggs

**Files:** Create `app/not-found.tsx`, `app/not-found.module.css`, `app/components/easter-eggs/{index.tsx,konami.ts,logo-spin.ts,console-hello.ts,midnight.ts,guard.ts}`, `tests/easter-guard.test.mjs`.

**Interfaces:** `isSafeToPlay(doc: Document): boolean` — false when `document.activeElement` is inside `form`/`iframe`/`input`/`textarea`/`select`/`[contenteditable]`, or reduced motion is set.

- [ ] Step 1: Test `isSafeToPlay` with a fake active element inside a form → false; body → true.
- [ ] Step 2: 404 "Lost in transit": boarding pass with a draggable (pointer + keyboard arrows) stamp; link home and to `/countries`; returns HTTP 404.
- [ ] Step 3: Konami → 6 paper planes cross once (`--dur-4`·3), removed from DOM after; logo mark ×5 within 2s → orbit spins and settles on a random destination; console greeting with `/careers` link; after 00:00 local the theme-toggle moon winks once per session. Commit.

### Task 12: Search and mobile call bar

**Files:** Create `app/components/search/command-search.tsx`, `app/components/mobile-call-bar.tsx`; modify `package.json` build to run `pagefind --site App/Frontend/.next/server/app` (path confirmed during task) after `next build`.

- [ ] Step 1: ⌘K / Ctrl+K and a nav search button open `cmdk` dialog; results from Pagefind index; Esc closes and returns focus.
- [ ] Step 2: Mobile call bar (<768px) appears after hero leaves view, hides when any form is in view or keyboard is open; uses existing "Book a call" destination. Commit.

### Task 13: Blog article upgrades

**Files:** Modify `app/blog/[slug]/page.tsx`; create `app/blog/[slug]/opengraph-image.tsx`, `app/blog/components/{toc.tsx,related.tsx}`.

- [ ] Step 1: Reading time (words / 220, rounded up), sticky TOC from `##` headings (desktop), 3 related articles by same `tag` then newest.
- [ ] Step 2: OG image per article (title + brand) via `next/og`; if unsupported under build, fall back to article image. Commit.

### Task 14: SEO structure

**Files:** Create `app/sitemap.ts`, `app/robots.ts`, `app/lib/seo/json-ld.tsx`.

- [ ] Step 1: JSON-LD: `Organization` (layout), `Article` (blog), `FAQPage` (country FAQs), `BreadcrumbList` (inner pages), typed with `schema-dts`.
- [ ] Step 2: Sitemap lists every static route + all articles; validate with Google Rich Results test locally via saved HTML. Legacy-URL redirects only for entries documented in the migration docs. Commit.

### Task 15: Compare countries and student map

**Files:** Create `app/countries/compare/page.tsx`, `compare.module.css`, `app/about/results/student-map.tsx`.

- [ ] Step 1: Compare: choose 2–3 countries; rows only for fields present in `countries-content` (cost, intakes, post-study work, popular courses); missing value shows "See country guide" link, never a guess.
- [ ] Step 2: Student map: counts per country from `public/Data/students.json` (unique students per country), SVG world map, accessible table fallback. Commit.

### Task 16: Native lead form (gated)

- [ ] Step 0 (gate): Confirm with owner where leads must arrive (Zoho CRM vs D1). Do not start until answered.
- [ ] Step 1: Replace `ZohoContactForm` usages with `app/components/lead-form.tsx`, keeping identical fields and server validation; idempotency and thank-you rules from `AGENTS.md`; run `tests/lead-api.test.mjs`. Commit.

### Task 17: WhatsApp button (gated)

- [ ] Step 0 (gate): Owner supplies the WhatsApp number and greeting text.
- [ ] Step 1: Floating `wa.me` link (no prefilled personal data), hidden while forms are in view; coexists with mobile call bar. Commit.

### Task 18: Performance budget + editing guide

**Files:** Create `scripts/perf-budget.mjs`, `docs/EDITING-GUIDE.md`.

- [ ] Step 1: Budget: per-route JS ≤ 180 KB gz, hero image ≤ 200 KB, convert `public/**/*.{png,jpg}` > 300 KB to AVIF/WebP with originals kept; script fails the build on breach.
- [ ] Step 2: Editing guide with screenshots: start the editor, add a blog, add a video, edit country text, publish. Commit.

### Task 19: Final verification

- [ ] `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` all pass.
- [ ] axe on `/`, `/countries/usa`, `/blog/<any>`, `/premium`, 404: 0 serious/critical.
- [ ] Lighthouse mobile on `/`: performance ≥ 90, accessibility ≥ 95.
- [ ] 390 + 1440 review of priority pages; reduced-motion pass; form submission journey unchanged.
- [ ] Update `MEMORY.md` and `AGENTS.md` folder structure section.
