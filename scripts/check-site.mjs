// `npm run check`: everything that must pass before a deploy, in one command.
//   1 type check · 2 lint · 3 build (image limits, page limits, static pages)
//   4 tests against the built site · 5 every link and file on every page
//   6 every page opened in a real browser (must load without errors) · 7 Lighthouse
// Runs the real Cloudflare build locally (wrangler, port 8792). Exit code 0 only when all pass.
import { spawn, spawnSync } from "node:child_process";
import { readdir, readFile, mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
// GitHub's Linux machines block Chrome's sandbox; it is only turned off there (CI=true).
const ciChromeFlags = process.env.CI ? ["--no-sandbox", "--disable-dev-shm-usage"] : [];
const client = path.join(root, "App/Frontend/dist/client");
const port = 8792;
const base = `http://127.0.0.1:${port}`;
const results = [];
const step = (name, ok, note = "") => { results.push({ name, ok, note }); console.log(`${ok ? "PASS" : ok === null ? "NOT RUN" : "FAIL"}  ${name}${note ? ` — ${note}` : ""}`); };
const run = (name, cmd) => step(name, spawnSync(cmd, { cwd: root, shell: true, stdio: "inherit" }).status === 0);

run("Type check", "npm run typecheck");
run("Lint", "npm run lint -- --quiet");
run("Build", "npm run build");
if (results.some((r) => r.ok === false)) finish();

var server = spawn(process.execPath, ["./node_modules/wrangler/bin/wrangler.js", "dev", "--config", "wrangler.jsonc", "--local", "--port", String(port), "--ip", "127.0.0.1", "--inspector-port", "0", "--show-interactive-dev-session=false"], { cwd: root, stdio: "ignore" });
process.on("exit", () => server.kill());
for (let i = 0; ; i++) {
  try { if ((await fetch(`${base}/robots.txt`)).ok) break; } catch {}
  if (i > 120) { step("Local server", false, "did not start"); finish(); }
  await new Promise((r) => setTimeout(r, 500));
}

// Tests. The lead API needs the D1 database; until it exists those tests can't run, and that is reported.
// A valid test submission (local server only) tells whether storage is available.
const probe = await fetch(`${base}/api/v1/leads`, {
  method: "POST",
  headers: { "content-type": "application/json", "idempotency-key": crypto.randomUUID() },
  body: JSON.stringify({ formCode: "homepage_consultation", sourcePath: "/", name: "Site Check", email: "site-check@example.com", phone: "+919000000000", message: "Automated local check" }),
});
const dbReady = probe.status !== 503;
const testFiles = (await readdir(path.join(root, "tests"))).filter((f) => f.endsWith(".test.mjs") && (dbReady || f !== "lead-api.test.mjs")).map((f) => `tests/${f}`);
step("Tests", spawnSync(process.execPath, ["--test", ...testFiles], { cwd: root, stdio: "inherit", env: { ...process.env, TEST_BASE_URL: base } }).status === 0);
if (!dbReady) step("Lead API tests", null, "the D1 database is not set up, so form submissions can't be tested");

// Every page, and every same-site link, image, script and style it references.
const pages = [];
const walk = async (dir) => { for (const e of await readdir(dir, { withFileTypes: true })) { const f = path.join(dir, e.name); if (e.isDirectory()) { if (e.name !== "_next") await walk(f); } else if (e.name.endsWith(".html") && !["404.html", "offline.html"].includes(e.name)) pages.push(f); } };
await walk(client);
const refs = new Map();
for (const file of pages) {
  const route = "/" + path.relative(client, file).split(path.sep).join("/").replace(/(index)?\.html$/, "");
  for (const m of (await readFile(file, "utf8")).matchAll(/\s(?:href|src)="(\/(?!\/)[^"#]*)"/g)) {
    const url = m[1].replace(/&amp;/g, "&");
    if (!refs.has(url)) refs.set(url, route.replace(/\/$/, "") || "/");
  }
}
const broken = [];
const urls = [...refs.keys()];
for (let i = 0; i < urls.length; i += 16) {
  await Promise.all(urls.slice(i, i + 16).map(async (url) => {
    const res = await fetch(base + url, { redirect: "follow" }).catch(() => null);
    await res?.body?.cancel();
    if (!res || res.status >= 400) broken.push(`${res?.status ?? "ERR"} ${url} (on ${refs.get(url)})`);
  }));
}
step("Links and files", broken.length === 0, `${pages.length} pages, ${urls.length} addresses${broken.length ? `:\n    ${broken.join("\n    ")}` : ""}`);

// Every page in headless Chrome: it must keep its title and content after the scripts start,
// with no script errors. (A page can be fine as a file and still crash once scripts run.)
{
  const { default: puppeteer } = await import("puppeteer-core");
  const { Launcher } = await import("chrome-launcher");
  const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true, args: ciChromeFlags });
  const failures = [];
  const routes = pages.map((f) => "/" + path.relative(client, f).split(path.sep).join("/").replace(/(index)?\.html$/, "").replace(/\/$/, ""));
  const ignore = /report-only Content Security Policy|Transition was (skipped|aborted)/;
  const visit = async (route) => {
    const tab = await browser.newPage();
    const errors = [];
    tab.on("pageerror", (e) => { if (!ignore.test(String(e?.message ?? e))) errors.push(String(e?.message ?? e)); });
    try {
      await tab.goto(base + (route || "/"), { waitUntil: "load", timeout: 30000 });
      await new Promise((r) => setTimeout(r, 1500));
      const state = await tab.evaluate(() => ({ crashed: document.documentElement.id === "__next_error__", title: document.title, text: document.body.innerText.length }));
      if (state.crashed || !state.title || state.text < 200 || errors.length) failures.push(`${route || "/"}: ${state.crashed ? "crashed" : !state.title ? "no title" : state.text < 200 ? "almost empty" : errors[0]}`);
    } catch (e) { failures.push(`${route || "/"}: ${e.message}`); }
    await tab.close();
  };
  for (let i = 0; i < routes.length; i += 4) await Promise.all(routes.slice(i, i + 4).map(visit));
  await browser.close();
  step("Pages in a real browser", failures.length === 0, `${routes.length} pages${failures.length ? `:\n    ${failures.join("\n    ")}` : ""}`);
}

// Lighthouse (phone settings) on one page of each kind. Speed is reported, not enforced:
// it varies with the machine; the other three must stay at 90 or above.
const out = await mkdtemp(path.join(tmpdir(), "ow-lh-"));
const blog = path.basename(pages.find((p) => p.includes(`${path.sep}blog${path.sep}`)) ?? "", ".html");
for (const route of ["/", "/countries/uk", blog ? `/blog/${blog}` : "/blog"]) {
  const json = path.join(out, "lh.json");
  spawnSync(process.execPath, ["./node_modules/lighthouse/cli/index.js", base + route, "--quiet", `--chrome-flags=--headless=new ${ciChromeFlags.join(" ")}`, "--only-categories=performance,accessibility,best-practices,seo", "--output=json", `--output-path=${json}`], { cwd: root });
  try {
    const c = JSON.parse(await readFile(json, "utf8")).categories;
    const s = Object.fromEntries(Object.values(c).map((x) => [x.id, Math.round(x.score * 100)]));
    step(`Lighthouse ${route}`, s.accessibility >= 90 && s["best-practices"] >= 90 && s.seo >= 90, `speed ${s.performance}, accessibility ${s.accessibility}, best practices ${s["best-practices"]}, SEO ${s.seo}`);
  } catch { step(`Lighthouse ${route}`, false, "could not run (is Chrome installed?)"); }
}
finish();

function finish() {
  server?.kill?.();
  const failed = results.filter((r) => r.ok === false).length;
  const notRun = results.filter((r) => r.ok === null).length;
  console.log(`\n${failed ? `FAILED: ${failed} check(s)` : "All checks passed"}${notRun ? `; ${notRun} could not run (see NOT RUN above)` : ""}.`);
  process.exit(failed ? 1 : 0);
}
