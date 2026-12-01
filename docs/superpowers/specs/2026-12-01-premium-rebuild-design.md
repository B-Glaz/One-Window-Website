# Premium polish + beginner-editable content — design

Status: approved by owner 2026-12-01 (all four approval items); optional extras under review

## Intent

One Window is pre-launch. The owner wants (1) a premium, signature-feeling site with smooth motion,
animated icons, invisible micro-details and easter eggs, and (2) a codebase reorganised so a person
with no HTML knowledge can update blogs, videos and page text. Large steps are acceptable because
nothing is live yet.

## Goals

- Non-coders edit blogs, videos, country text, testimonials and team cards through a visual `/admin`
  editor; no code file is touched for routine content.
- One motion language (tokens + one icon system) used everywhere.
- A recognisable signature: the **window / aperture** motif (the brand name) used for page
  transitions, image reveals and the 404 page.
- Remove duplication: one country landing template, one blog renderer, CSS split by concern.
- Fix visible defects found in review: fonts not loading, images popping in, Zoho blank band,
  default 404.

## Non-goals

- No route or URL changes, no new form fields, no tracking changes, no new public claims or stats.
- No hosted CMS, database or paid service.
- No backend/API changes.

## Anti-goals (failure even if it "works")

- Motion that delays reading, blocks forms, or ignores `prefers-reduced-motion`.
- An editor that lets someone break the layout or publish broken HTML.
- Easter eggs that are discoverable by accident during an enquiry, or that track anyone.

## Approaches considered (content editing)

| Option | Trade-off | Decision |
| --- | --- | --- |
| A. Plain content files | Zero deps, but still file editing | Underlies B |
| **B. Keystatic visual editor on files** | One dependency; edits saved as files in the repo; local mode now, GitHub mode at launch | **Chosen** (owner delegated the how) |
| C. Hosted CMS (Sanity/Contentful) | Best editor UX, external account + cost + API coupling | Rejected: violates "no external services without need" |

## Design

### Phase 0 — Foundations (fix what visitors see)
- Find and stop whatever rewrites `globals.css` every ~30 s (seen in dev-server HMR log) before any CSS work.
- Load fonts properly with `next/font`: Geist (display + interface), Inter (body). SF Pro is not
  licensed for web embedding; Geist replaces it for display. Tokens keep the same role names.
- Image placeholders: blurred low-res placeholder → fade-in for every `MediaImage`; fix blank blog thumbnails.
- Zoho form: reserved height + soft skeleton so no blank band.

### Phase 1 — Content structure
```
content/
  blog/<slug>.mdoc         one file per article (55 migrated by script, then verified)
  videos/<slug>.yaml       title, YouTube ID, description, thumbnail
  countries/<code>.yaml    all country page + landing copy
  team/, testimonials/, students.json → collections
  site/home.yaml, navigation.yaml, footer.yaml
keystatic.config.ts        schema = the only place fields are defined
```
- `/admin` (Keystatic) with labelled forms, rich text limited to headings/lists/links/images, image upload.
- Readers stay server-rendered; rich text rendered by a narrow allowlist (no raw HTML).
- One `CountryLanding` template replaces the near-duplicate UK/France/Malta/USA landing pages.
- Videos use a click-to-load YouTube facade (no third-party load until click).
- A one-page `docs/EDITING-GUIDE.md` with screenshots for non-coders.

### Phase 2 — Code reduction
- Split `globals.css` (~10k lines) into `tokens.css`, `base.css`, and co-located component modules;
  delete unused selectors (measured via browser CSS coverage on all routes, not guessed).
- Delete `blog.ts` / duplicated landing modules after migration parity is verified.

### Phase 3 — Motion system + animated icons
- Motion tokens: durations (120/220/420/700 ms), easings (`--ease-out-soft`, `--ease-spring`),
  stagger step. Every animation reads tokens.
- `<Icon name="globe" motion="hover|enter|loop">`: custom-tuned SVG icons (Lucide base) where each
  icon has a *meaningful* micro-motion — globe turns, plane traces its path, check draws its stroke,
  calendar page flips, arrow nudges and returns with overshoot, chevron morphs to ×. Pure CSS/SVG
  stroke + transform, GPU-only properties, no new animation library.
- Reduced motion: icons render static; reveals become instant opacity.

### Phase 4 — Signature + micro-details
Signature: **the aperture**. Page navigations use the View Transitions API with a rounded-window
reveal; hero imagery opens through a window mask; the logo mark subtly breathes on load.

Micro-details (each small, all token-driven):
- `text-wrap: balance` on headings, `pretty` on paragraphs; tabular numerals + count-up on stats.
- Pointer-tracked soft light on glass cards (desktop, fine pointer only).
- Nav hides on scroll down, returns on scroll up; thin scroll-progress line on articles; reading time.
- Animated link underlines, magnetic primary CTA (subtle), pressed-state scale on buttons.
- Phone/email click → "copied" toast option; focus rings that animate in.
- Branded scrollbar, `::selection`, caret colour, print stylesheet for blog articles.
- Tab title changes gently when the visitor leaves the tab (copy needs approval).

### Phase 5 — Easter eggs (no tracking, never on form focus)
1. 404 = "Lost in transit": an animated boarding pass with a stamp you can drag; links home.
2. Konami code → paper planes fly across the screen once.
3. Click the logo mark 5 times → the country orbit spins and lands on a random destination.
4. DevTools console greeting with a link to `/careers`.
5. After midnight local time, the theme toggle's moon winks (small, silent).

### Phase 6 — Verification
Typecheck, lint, build, content-parity script (every migrated article/country renders identical text),
axe on priority templates, Lighthouse mobile ≥ 95 perf/a11y, 390 px + 1440 px visual review,
reduced-motion pass, form submission journey unchanged.

## Design system (frontend-design pass)

Subject: international study guidance for Indian students and their parents. Audience: a 17–24-year-old
and a parent deciding together. The page's job: make a big, expensive, uncertain decision feel guided.

**Colour** (One Window navy/blue dominate; nothing new invented)
| Token | Hex | Role |
| --- | --- | --- |
| `--navy` | #143369 | headings, dark sections, primary buttons |
| `--blue` | #0c71c3 | links, focus, active states |
| `--sky` | #2ea3f2 | the single light/motion accent (aperture glow, progress line) |
| `--pale` | #f1f6ff | page canvas (cool, not cream) |
| `--ink` | #111827 | body text |
| `--coral` | #ff9784 | easter eggs and stamps only |

**Type.** SF Pro can't be self-hosted (licence), and Geist/Inter are the generic default pairing.
Proposal: **Bricolage Grotesque** (display; variable optical size and width so headlines can be set
tight and characterful) + **Figtree** (body/interface; warm, highly legible at small sizes). Both OFL,
self-hosted via `next/font`. Scale: 1.25 ratio from 17px body (17 / 21 / 27 / 33 / 42 / 52 / 66),
body line-height 1.6, measure ≤ 68ch, headings left-aligned, sentence case.

**Layout concept — "through the window".** Imagery and key moments sit inside framed apertures whose
corner radius follows hierarchy (frame > panel > control), never one radius for everything.
```
┌──────────────── frame r32 ────────────────┐
│  Headline, left-aligned, large             │
│  ┌──── panel r20 ────┐  ┌── aperture ───┐ │
│  │ copy   [btn r12]  │  │  photo, mask  │ │
│  └───────────────────┘  └───────────────┘ │
└────────────────────────────────────────────┘
```

**Principles**
1. Spend boldness once per page: the aperture reveal. Everything else is quiet.
2. Motion answers actions (open, expand, confirm); only one page-load sequence (hero).
3. Structure carries meaning: numbers only on real sequences, labels only where they inform.

**Review against generic defaults — what this changes in the current site**
- The hero gradient on "whole future" is the single-word-accent tell → headline set in one colour; the
  emphasis moves to the aperture image instead.
- 29 scroll-reveal fade/slide sections → removed; reveals kept only for the hero sequence.
- "01/02" markers on the profile-evaluation cards (not a sequence) → removed; kept on "From vision to
  victory" (a real process).
- `→` appended to link text ("Meet the full team →") → replaced by the animated arrow icon on hover.
- One `--radius: 24px` on everything (SaaS-card kit) → radius scale + concentric nesting below.

## Corner radii — concentric nesting rule

**Why subtraction alone looks off.** Two rounded corners look parallel only when their arcs share a
centre. With the same radius inside and out, the gap is wider at the corner than along the sides. With
plain `R − d` and a large gap, the inner radius hits 0 and a square corner sits inside a round one.

**Rule** (`d = border + padding` of the parent):
1. `d ≤ R/2` → concentric: `r = R − d`
2. `R/2 < d < R` → floor: `r = R/2`
3. `d ≥ R` → edges no longer read as nested: `r = own` (the element's own token)

```js
export function innerRadius(outer, border = 0, padding = 0, own = outer / 2) {
  const d = border + padding;
  if (d >= outer) return own;          // regime 3
  return Math.max(outer - d, outer / 2); // regimes 1–2
}
```

```css
/* parent sets --r (its radius) and --d (border + padding); child computes its own --r */
.nest > * {
  --R: var(--r-parent);
  --r: calc(
    max(var(--R) - var(--d), var(--R) / 2)
    + clamp(0px, (var(--d) - var(--R) + 1px) * 1000, max(0px, var(--r-own) - var(--R) / 2))
    - clamp(0px, (var(--d) - var(--R) + 1px) * 1000, max(0px, var(--R) / 2 - var(--r-own)))
  );
  border-radius: var(--r);
}
```
(The two `clamp()` terms are a pure-length step function: 0 while `d < R`, and shift the floor to
`own` once `d ≥ R`. No unit division, so it works in all evergreen browsers. Each child re-exports
`--r` as the next level's `--r-parent`, so three or more levels nest correctly.)

**Worked examples**
| Parent | d | Regime | Inner r |
| --- | --- | --- | --- |
| card 16, padding 4 | 4 | concentric | 12 → next level 8 |
| card 12, border 1, padding 4 | 5 | concentric | 7 |
| card 12, padding 8 | 8 | floor | 6 |
| card 12, padding 24 | 24 | own | own token (e.g. 10) |

**Tokens.** Base scale `--radius-frame: 32px`, `--radius-panel: 20px`, `--radius-control: 12px`,
`--radius-chip: 999px` (pills stay pills at every level). Spacing tokens are px-based so radius and
padding share units. In Figma: number variables `radius/frame|panel|control` and `space/*`; Figma
variables can't compute, so publish derived variables (`radius/panel-in-frame-12 = 20`) generated from
the JS function, and lint components against them.

**Common mistakes**
- Forgetting the parent border (or a `box-shadow` spread / `outline` used as a border).
- At three+ levels, subtracting from the outermost radius instead of the immediate parent.
- Mixing rem padding with px radius in hand-written values (tokens drift at non-16px root sizes).
- Percent radii (`50%`) on non-square elements — they make ellipses, not concentric arcs.
- Images inside a clipped card: give the image the computed `--r`, not the card's radius.

## Needs owner approval
- Adding `@keystatic/core` + `@keystatic/next` (one editor dependency).
- Easter-egg copy and the away-tab title copy (new public copy).
- Typefaces: Bricolage Grotesque + Figtree replacing SF Pro / Geist / Inter.
- Removing the gradient word in the hero headline and most scroll-reveal animations (visual change to approved pages).

## Left to the builder
Exact icon set per page, exact easing values within token ranges, migration script internals.
