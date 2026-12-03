# One Window website: handoff log

How to use this file:
- Each working session gets its own section ("Session 1", "Session 2", …). **Never rewrite an earlier session**: add the next one below it.
- Every session has the same six parts: Goal · Where things started · Files involved · What changed · What failed and why · Next steps.
- Update the current session's section as work happens, not only at the end.

---

## Session 1 (1–3 December 2026)

### 1. The goal
Make the One Window site feel premium and "done by great professionals":
- **Signature design:** smooth motion, animated icons, small invisible details, easter eggs.
- **Beginner-friendly content:** less code, and content a non-coder can edit (blogs, videos, text, country pages).
- **Country pages:** remastered, with the new Word-document content and one shared design.
- **University showcase:** a logo scroller plus an interactive world map with a magnifying lens.
- **NTU Coffee Chat event page:** restyled after the poster, with the official Zoho form.

### 2. Where things started
- **Stack:** Next 16 (production on Vercel) with vinext for local dev (`npm run dev` on http://127.0.0.1:5173). The dev server renders pages inside workerd, so **pages cannot read files from disk at runtime**.
- **Fonts:** the intended fonts never loaded; visitors saw the Montserrat fallback.
- **Blog:** 54 articles lived in one 7,600-line `blog.ts`.
- **Duplication:** country landing pages were near-copies, and `globals.css` was about 10,000 lines.
- **Country pages:** built by a parser that guessed headings from raw text.
- **Smaller gaps:** a default black 404 page, no search, no sitemap.
- **Another AI session works in the same folder.** It has edited `globals.css`, `tokens.css`, the Premium page, `country-landing-layout.tsx` and the homepage. Commit only your own files, and leave its changes alone.

### 3. Files involved (main ones)
- **Design system:** `App/Frontend/app/styles/` holds `tokens.css` (colour, type, radius, motion), `icon-motion.css`, `aperture.css`, `details.css` and `search-and-call-bar.css`. `app/lib/inner-radius.ts` implements the concentric corner rule.
- **Content (edited at `/keystatic`):** `App/Frontend/content/` holds
  - `blog/*.mdoc`
  - `video-stories/*.yaml`
  - `site/home.yaml`
  - `countries/*.mdoc`
  - `universities/*.yaml`

  `keystatic.config.ts` defines every field.
- **Content pipeline:**
  - `scripts/build-content.mjs` turns `content/` into `app/lib/content/generated/*.json`. That folder is git-ignored, and the script runs before dev, build and test.
  - `npm run admin` starts the editor at http://localhost:3100/keystatic.
- **Country pages:**
  - `app/countries/country-guide.tsx` is the one shared design for every country guide.
  - `app/lib/content/country-guide.ts` is the guide parser.
  - `scripts/import-country-docs.py` imports the Word documents, and `scripts/import-country-raw.mjs` imports the old profiles.
  - USA, UK and France ad pages use `app/landingpage/country-landing.tsx`.
- **Universities and map:**
  - `app/components/universities/` holds the scroller, the map with the lens, and the logo tile.
  - Scripts: `scripts/add-universities.mjs` (Wikidata, falling back to OpenStreetMap, with no repeats), `scripts/fetch-university-logos.mjs`, `scripts/trim-university-logos.mjs`, `scripts/find-missing-logos.mjs` and `scripts/build-world-map.mjs`.
  - Shared projection: `app/lib/map-projection.ts`.
- **Signature, details and easter eggs:**
  - `components/aperture-transitions.tsx`, `components/site-details.tsx`, `components/easter-eggs/`
  - `app/not-found.tsx` (the "Lost in transit" 404)
  - `components/experience-seal.tsx` (the 18+ seal)
- **Search and SEO:** `components/site-search.tsx` (⌘K), `components/mobile-call-bar.tsx`, `app/sitemap.ts`, `app/robots.ts`, `components/organization-json-ld.tsx`.
- **Events:**
  - `app/events/ntu-2-0/` holds the NTU page; it also appears at `app/events/in-person/ntu02`.
  - `app/events/in-person/page.tsx` shows the event tab cards.
  - `components/country-directory-link.tsx` makes every "All countries" link open the menu list.
- **Docs:** `docs/EDITING-GUIDE.md` (for non-coders); `docs/superpowers/specs|plans/2026-12-01-premium-rebuild*`; `MEMORY.md`.
- **Tests (`tests/`):** blog parity, content parity, landing content, country guide, universities (pins inside borders, no repeats), easter-egg guard, inner radius.

### 4. What changed
- **Foundations**
  - Tokens and the concentric-radius rule.
  - Fonts that actually load (the heading font was later switched back to SF Pro by the other session).
  - Images fade in, and a loading placeholder fills the Zoho form box.
- **Editable content**
  - All blog posts, the homepage text, the video stories, the country guides and the universities are editable at `/keystatic`.
  - The 7,600-line blog file is gone.
- **Less code**
  - One landing template for USA, UK and France (−2,515 lines).
  - 624 unused CSS selectors removed.
- **Motion and personality**
  - Every Lucide icon animates by meaning.
  - The aperture page and theme transition.
  - Micro-details: navigation hides on scroll, reading progress, count-ups, pointer light, magnetic buttons, focus rings, print styles, away-tab title.
  - Easter eggs: the boarding-pass 404, Konami paper planes, the five-click logo spin, the console hello, the midnight moon wink.
- **Search and SEO**
  - ⌘K search, the phone call bar, "Read next" on articles.
  - Sitemap, robots file and organisation data.
- **Country pages**
  - All 18 guides share one design: lead band, jump bar, card grids, dropdowns, tables, FAQs, sources and the enquiry band.
  - Content comes from the 13 Word documents plus the older text for 5 countries. Each page lists its universities, with logos beside university names in the guide text.
  - The `/countries` index page was removed. Its links now open the menu's "All countries" list.
- **Universities**
  - 233 universities across 16 countries, each at its own campus (Dubai campuses included). Every pin is tested to sit inside its country's borders, with no repeats.
  - 168 have real logos, trimmed so they're never tiny and blended so there's no grey patch.
  - The homepage has a top-15 scroller, plus a full-width dotted world map:
    - flight paths from India;
    - a lens that names every campus inside it;
    - a swipeable map with an automatic lens tour on phones;
    - the heading "From One Window to 233 universities across 16 countries".
- **Homepage**
  - The 18+ years seal beside the accreditations.
  - YouTube-red play buttons on the video stories.
  - The "Free consultation" navigation button kept on one line.
- **NTU event**
  - Restyled after the poster in a quieter, refined version, with the official Zoho form at the top.
  - Listed as a tab card on `/events/in-person` and opening at `/events/in-person/ntu02`. `/events/ntu-2-0` still works.

### 5. What failed and why
- **The editor first saved nothing:** vinext dev runs pages in workerd, which has no file system. The fix: the editor runs on Next/Node (`npm run admin`), and pages read generated JSON.
- **Wikidata rate limits** (429 errors and "maxlag" replies) stalled the university import twice. The fix: about one request a second, retries, and no maxlag flag.
- **Name-based matching moved Birmingham UK to Dubai.** The fix: the same name in a different country counts as a separate campus. A test now guards this.
- **A wrong database match:** "Academy of Arts" matched a New York drama school, so it was rejected and the official name was used instead.
- **Malta's production build broke** because it imported the renamed USA stylesheet. It was fixed and caught by `npm run build`.
- **Shell quoting corrupted several edits** (stray backspace characters, lost `\s` escapes). Use files or the Edit tool for anything with regex or backslashes.
- **Installing packages was blocked** until the owner gave an explicit yes, as the project rules require.
- **Third-party skills from GitHub were not downloaded.** Installing unvetted files is not allowed. Use the reviewed plugin catalog, or have the owner install them.
- **Not finished:**
  - 2 universities have no known location (Bay Atlantic University, Helvetic Business School).
  - 65 universities show name tiles because no public logo was found.
  - The France ad landing page still has USA text.
  - 4 lead API tests need a live backend; they failed before this work too.

### 6. Next steps
1. Supply the missing university addresses and logos. Then run add-universities, fetch-university-logos and trim-university-logos.
2. Fix the student-data errors: University College Cork is listed under the Netherlands, and Maastricht School of Management under New Zealand.
3. Provide real France copy for `/landingpage/france`.
4. Decide on a redirect for the old `/countries` address, and whether `/events/ntu-2-0` should point to `/events/in-person/ntu02`.
5. Split `globals.css` into section files once no other session is editing it.
6. Plan 16–17: decide where leads must arrive (Zoho or the site's database), and send the WhatsApp number.
7. Optional: the Playfair Display font for the NTU page; the compare-countries page; the student map on the results page.
8. Design tools: install the recommended reviewed plugins (see the end of Session 1), then run a full design-critique pass.
