import puppeteer from "puppeteer";

const origin = process.env.AUDIT_ORIGIN ?? "http://127.0.0.1:3000";
const viewportWidth = Number(process.env.AUDIT_WIDTH ?? 390);
const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const page = await browser.newPage();
await page.setViewport({ width: viewportWidth, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });

const pending = [
  "/",
  "/about",
  "/about/consultants",
  "/about/our-results",
  "/about/ourstory",
  "/about/oursuccess",
  "/about/results",
  "/about/story",
  "/bachelors",
  "/blog",
  "/newsroom",
  "/careers",
  "/countries",
  "/countries/australia",
  "/countries/canada",
  "/countries/denmark",
  "/countries/dubai",
  "/countries/europe",
  "/countries/france",
  "/countries/germany",
  "/countries/hong-kong",
  "/countries/ireland",
  "/countries/italy",
  "/countries/luxembourg",
  "/countries/malta",
  "/countries/netherlands",
  "/countries/new-zealand",
  "/countries/singapore",
  "/countries/spain",
  "/countries/sweden",
  "/countries/switzerland",
  "/countries/uk",
  "/countries/usa",
  "/events",
  "/events/europe",
  "/events/in-person",
  "/events/virtual",
  "/for-foreign-universities",
  "/for-indian-universities",
  "/for-schools",
  "/free-resources",
  "/india",
  "/landingpage/france",
  "/landingpage/malta",
  "/landingpage/uk",
  "/landingpage/usa",
  "/newsroom",
  "/premium",
  "/resources/do-it-yourself",
  "/resources/tools",
  "/services/bachelors",
  "/services/masters",
  "/services/mba",
  "/student-stories",
  "/thank-you",
  "/yourcountry",
];
const visited = new Set();
const results = [];

while (pending.length && visited.size < 180) {
  const pathname = pending.shift();
  if (!pathname || visited.has(pathname)) continue;
  visited.add(pathname);

  const errors = [];
  const onConsole = (message) => {
    if (message.type() === "error") errors.push(message.text());
  };
  page.on("console", onConsole);

  try {
    const response = await page.goto(`${origin}${pathname}`, { waitUntil: "networkidle2", timeout: 30_000 });
    const metrics = await page.evaluate(() => {
      const root = document.documentElement;
      const viewportWidth = root.clientWidth;
      const overflowElements = [...document.querySelectorAll("body *")]
        .filter((element) => {
          const rect = element.getBoundingClientRect();
          return rect.right > viewportWidth + 1 || rect.left < -1;
        })
        .slice(0, 8)
        .map((element) => ({
          tag: element.tagName.toLowerCase(),
          className: typeof element.className === "string" ? element.className.slice(0, 100) : "",
          left: Math.round(element.getBoundingClientRect().left),
          right: Math.round(element.getBoundingClientRect().right),
        }));
      const links = [...document.querySelectorAll("a[href]")]
        .map((anchor) => anchor.href)
        .filter((href) => href.startsWith(location.origin))
        .map((href) => new URL(href).pathname)
        .filter((value) => !value.startsWith("/api/"));
      const brokenImages = [...document.images]
        .filter((image) => image.currentSrc && image.complete && image.naturalWidth === 0)
        .map((image) => image.currentSrc)
        .slice(0, 8);
      return {
        title: document.title,
        width: root.scrollWidth,
        viewportWidth,
        height: root.scrollHeight,
        overflowElements,
        links: [...new Set(links)],
        brokenImages,
      };
    });

    for (const link of metrics.links) if (!visited.has(link) && !pending.includes(link)) pending.push(link);
    results.push({
      pathname,
      status: response?.status() ?? 0,
      overflow: metrics.width - metrics.viewportWidth,
      height: metrics.height,
      overflowElements: metrics.overflowElements,
      consoleErrors: errors.slice(0, 5),
      brokenImages: metrics.brokenImages,
    });
  } catch (error) {
    results.push({ pathname, status: 0, overflow: null, error: error.message, consoleErrors: errors.slice(0, 5) });
  } finally {
    page.off("console", onConsole);
  }
}

await browser.close();

const failures = results.filter((result) => result.status >= 400 || result.status === 0 || result.overflow > 1 || result.consoleErrors.length || result.brokenImages?.length);
const report = process.env.AUDIT_SUMMARY_ONLY === "1"
  ? {
      audited: results.length,
      viewportWidth,
      failures,
      tallest: [...results]
        .filter((result) => result.height)
        .sort((first, second) => second.height - first.height)
        .slice(0, 10)
        .map(({ pathname, height }) => ({ pathname, height })),
    }
  : { audited: results.length, viewportWidth, failures, results };
console.log(JSON.stringify(report, null, 2));
process.exitCode = failures.length ? 1 : 0;
