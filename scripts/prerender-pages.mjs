// After `vinext build`: render every public page once and save it into the static files
// (App/Frontend/dist/client/<path>.html, plus robots.txt and sitemap.xml). Cloudflare then
// serves pages straight from its static file store (free, unlimited, cached at the edge);
// redirects go into _redirects and "not found" into 404.html, so the Worker only runs for /api
// and the CMS editor (wrangler.jsonc run_worker_first).
// Content already changes only on rebuild (Keystatic files), so nothing becomes stale.
import { spawn } from "node:child_process";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "App/Frontend/dist/client");
const port = 8791;
const base = `http://127.0.0.1:${port}`;

const server = spawn(
  process.execPath,
  ["./node_modules/wrangler/bin/wrangler.js", "dev", "--config", "wrangler.jsonc", "--local", "--port", String(port), "--ip", "127.0.0.1", "--inspector-port", "0", "--show-interactive-dev-session=false"],
  { cwd: root, stdio: ["ignore", "ignore", "inherit"] },
);
const stop = () => server.kill();
process.on("exit", stop);

try {
  for (let i = 0; ; i++) {
    try { if ((await fetch(base + "/robots.txt")).ok) break; } catch {}
    if (i > 120) throw new Error("local server did not start");
    await new Promise((r) => setTimeout(r, 500));
  }

  // Every page folder without a [param], every link found on the way, and the sitemap.
  const queue = new Set(["/"]);
  const walk = async (dir, route) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      if (!e.isDirectory() || /^[[(_.]|^(api|keystatic|components|lib|styles|generated)$/.test(e.name)) continue;
      const next = `${route}/${e.name}`;
      if ((await readdir(path.join(dir, e.name))).includes("page.tsx")) queue.add(next);
      await walk(path.join(dir, e.name), next);
    }
  };
  await walk(path.join(root, "App/Frontend/app"), "");
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  for (const m of sitemap.matchAll(/<loc>https?:\/\/[^/<]+(\/[^<]*)?<\/loc>/g)) queue.add(m[1] || "/");

  // The two latin text fonts are found late (inside CSS); tell the browser about them up front.
  const media = await readdir(path.join(out, "_next/static/media"));
  const fontLinks = media
    .filter((f) => /^(figtree|bricolage-grotesque)-latin-wght-normal\.[\w-]+\.woff2$/.test(f))
    .map((f) => `<link rel="preload" href="/_next/static/media/${f}" as="font" type="font/woff2" crossorigin>`)
    .join("");

  // Link previews (WhatsApp, LinkedIn, Facebook) can't show AVIF/WebP: give those pages a
  // 1200x630 JPG copy in /og/ and point og:image / twitter:image at it.
  const previews = new Map();
  const previewFor = async (url) => {
    const local = url.replace(/^https?:\/\/[^/]+/, "");
    if (!/\.(avif|webp)$/i.test(local) || !local.startsWith("/")) return null;
    if (!previews.has(local)) {
      const name = `/og/${path.basename(local).replace(/\.\w+$/, "")}-${createHash("sha1").update(local).digest("hex").slice(0, 6)}.jpg`;
      await mkdir(path.join(out, "og"), { recursive: true });
      await sharp(path.join(out, decodeURI(local))).resize(1200, 630, { fit: "cover", position: "attention" }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(out, name));
      previews.set(local, name);
    }
    return { from: url, to: url.replace(local, previews.get(local)) };
  };

  // Size limits: the build fails if a page grows past these, naming the page.
  const PAGE_LIMIT_KB = 450; // raw HTML (Cloudflare compresses it to roughly a tenth)
  const SCRIPT_LIMIT = 60; // script files a page asks for
  const overBudget = [];

  let saved = 0;
  const skipped = [];
  // The page moved to /your-path; links already shared keep working (addresses are case-sensitive).
  const redirects = ["/OWxS360 /your-path 301", "/owxs360 /your-path 301"];
  for (const route of queue) {
    // Ask the way search bots do: vinext then puts <title>, description and share tags in <head>
    // instead of streaming them into the body. One file serves everyone, so all get the better copy.
    const res = await fetch(base + route, { redirect: "manual", headers: { "user-agent": "Mozilla/5.0 (compatible; Chrome-Lighthouse) OneWindowPrerender" } });
    const type = res.headers.get("content-type") ?? "";
    const location = res.headers.get("location");
    if ([301, 302, 307, 308].includes(res.status) && location?.startsWith("/")) { redirects.push(`${route} ${location} ${res.status}`); continue; }
    if (res.status !== 200 || !type.includes("text/html")) { skipped.push(`${res.status} ${route}`); await res.body?.cancel(); continue; }
    const html = await res.text();
    for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
      const href = decodeURI(m[1]).replace(/\/$/, "") || "/";
      if (!/\.[a-z0-9]{2,11}$/i.test(href) && !href.startsWith("/_next") && !href.startsWith("/api") && !href.startsWith("/keystatic")) queue.add(href);
    }
    let page = html.replace("<head>", `<head>${fontLinks}`);
    // Only whole <meta> tags change. The page also carries the framework's own data (length-
    // prefixed); editing a bare URL inside it corrupts it and the page crashes in the browser.
    for (const m of [...new Set([...page.matchAll(/<meta (?:property|name)="(?:og|twitter):image" content="([^"]+)"\/?>/g)].map((x) => x[0]))]) {
      const swap = await previewFor(m.match(/content="([^"]+)"/)[1]);
      if (swap) page = page.split(m).join(m.replace(swap.from, swap.to));
    }
    page = page.replace(/<meta property="og:image:type" content="image\/(avif|webp)"\/?>/g, "");
    const file = path.join(out, route === "/" ? "index.html" : `${route.slice(1)}.html`);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, page);
    const kb = Buffer.byteLength(page) >> 10;
    const scripts = (page.match(/<link rel="modulepreload"|<script[^>]+src=/g) ?? []).length;
    if (kb > PAGE_LIMIT_KB || scripts > SCRIPT_LIMIT) overBudget.push(`${route}: ${kb} KB, ${scripts} scripts`);
    saved++;
  }
  const notFound = await fetch(`${base}/__ow_missing_page__`);
  if (notFound.status !== 404) throw new Error(`404 page returned ${notFound.status}`);
  await writeFile(path.join(out, "404.html"), await notFound.text());
  await writeFile(path.join(out, "_redirects"), redirects.join("\n") + "\n");
  for (const name of ["robots.txt", "sitemap.xml"]) await writeFile(path.join(out, name), await (await fetch(`${base}/${name}`)).text());
  if (overBudget.length) throw new Error(`Pages over the size limit (${PAGE_LIMIT_KB} KB HTML / ${SCRIPT_LIMIT} scripts):\n  ${overBudget.join("\n  ")}`);
  console.log(`[prerender] ${saved} pages + 404.html; ${previews.size} JPG link previews; ${redirects.length} redirects in _redirects; not saved: ${skipped.join(", ") || "none"}`);
} finally {
  stop();
}
process.exit(0);
