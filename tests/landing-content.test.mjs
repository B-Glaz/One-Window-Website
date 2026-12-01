// Every word in a country's landing content file must appear on its page, with every source link and the form.
// Needs the dev server (npm run dev, http://127.0.0.1:5173); skips when it is not running.
import { test } from "node:test";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

const base = process.env.SITE_URL ?? "http://127.0.0.1:5173";
const countries = { usa: "usaLandingContent", uk: "ukLandingContent", france: "franceLandingContent" };

const serverUp = await fetch(base, { signal: AbortSignal.timeout(3000) }).then(() => true, () => false);

const decode = (html) =>
  html
    .replace(/<!--.*?-->/gs, "")
    .replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");

const strings = (value) =>
  typeof value === "string" ? [value] : Array.isArray(value) ? value.flatMap(strings) : value && typeof value === "object" ? Object.values(value).flatMap(strings) : [];

for (const [code, exportName] of Object.entries(countries)) {
  test(`/landingpage/${code} shows all of its content`, { skip: !serverUp && "dev server not running" }, async () => {
    const module = await import(pathToFileURL(`App/Frontend/app/countries-content/${code}-landing.ts`).href);
    const content = module[exportName];
    const html = decode(await (await fetch(`${base}/landingpage/${code}`)).text());
    const text = html.replace(/<[^>]+>/g, "");
    // Not shown by design: eyebrow labels (removed site-wide), hero proof points, and the mobile bar (appears after scrolling).
    const skip = new Set([content.phone.href, ...content.navigation.map(([, id]) => id), content.hero.image, content.life.image,
      content.hero.eyebrow, content.finalCta.eyebrow, content.eligibilityCta.eyebrow, ...(content.hero.proofPoints ?? []), content.mobileCta]);
    const missing = strings(content)
      .filter((s) => !skip.has(s) && !s.startsWith("/") && !s.startsWith("http"))
      .map((s) => s.replace(/\*\*/g, "").replace(/\[\[\/?size(=[^\]]+)?\]\]/g, "").split(/\n+/).map((line) => line.replace(/^\s*-\s+/, "").trim()))
      .flat()
      .filter((s) => s && !text.includes(s) && !html.includes(s));
    assert.deepEqual(missing, [], `${code}: text missing from the page`);
    for (const [, href] of content.sources) assert.ok(html.includes(`href="${href}"`), `${code}: missing source ${href}`);
    assert.ok(html.includes("zoho"), `${code}: enquiry form missing`);
  });
}
