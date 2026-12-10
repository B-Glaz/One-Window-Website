"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Zoho PageSense (heatmaps, session insights, A/B tests) for onewindow.co.in.
 *
 * • Runs only on the live domain, so local work and Vercel previews never pollute the data.
 * • The script address comes from NEXT_PUBLIC_PAGESENSE_SRC (build-time setting; see App/Frontend/.env.example), never hard-coded.
 * • Loads after the page is interactive. Zoho's snippet also hides the whole page until its
 *   script arrives (up to 10 seconds on a slow connection); that part is left out on purpose,
 *   so the site always appears immediately. Trade-off: an A/B test variant may swap in a moment
 *   after the original shows.
 */
const liveHosts = new Set(["onewindow.co.in", "www.onewindow.co.in"]);

export function ZohoPageSense() {
  useEffect(() => {
    const src = process.env.NEXT_PUBLIC_PAGESENSE_SRC;
    if (!src || !liveHosts.has(location.hostname)) return;
    // A page opened in the background (speculation rules) is not a visit until it is shown.
    if ((document as Document & { prerendering?: boolean }).prerendering) {
      document.addEventListener("prerenderingchange", () => loadPageSense(src), { once: true });
    } else loadPageSense(src);
  }, []);

  // Pages where the cookie bar is not shown for now (the visitor can use the page freely).
  const pathname = usePathname() ?? "";
  const hideBar = pagesWithoutCookieBar.some((path) => pathname === path || pathname.startsWith(`${path}/`));
  useEffect(() => {
    document.documentElement.classList.toggle("cookie-bar-hidden", hideBar);
  }, [hideBar]);

  useCookieBarLock(!hideBar);
  return null;
}

function loadPageSense(src: string) {
  if (document.getElementById("pagesense-script")) return;
  const conf = window as Window & { _ps_conf?: { version: string } };
  conf._ps_conf = { ...conf._ps_conf, version: "1.0" };
  const script = document.createElement("script");
  script.id = "pagesense-script";
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

/** Add a page path here to hide the cookie bar on it (and its sub-pages). */
const pagesWithoutCookieBar = ["/events/ntu-2-0"];

/**
 * While Zoho's cookie bar (#zcb-banner) is showing, the rest of the site is locked:
 * no scrolling (CSS, see cookie-banner.css), and everything else is `inert`, so it can't be
 * clicked, tapped or reached with the keyboard. Zoho hides the bar with display:none when the
 * visitor accepts; that unlocks the page. Returning visitors who already accepted never see it.
 */
function useCookieBarLock(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let bar: HTMLElement | null = null;
    let barWatcher: MutationObserver | null = null;
    const locked = new Set<Element>();

    const unlock = () => {
      locked.forEach((element) => element.removeAttribute("inert"));
      locked.clear();
      document.documentElement.classList.remove("cookie-bar-open");
    };
    const update = () => {
      const showing = bar !== null && bar.isConnected && getComputedStyle(bar).display !== "none";
      if (!showing) return unlock();
      document.documentElement.classList.add("cookie-bar-open");
      for (const child of document.body.children) {
        if (child === bar || child.tagName === "SCRIPT" || child.hasAttribute("inert")) continue;
        child.setAttribute("inert", "");
        locked.add(child);
      }
    };
    const findBar = () => {
      const found = document.getElementById("zcb-banner");
      if (found !== bar) {
        barWatcher?.disconnect();
        bar = found;
        if (bar) {
          barWatcher = new MutationObserver(update);
          barWatcher.observe(bar, { attributes: true, attributeFilter: ["style", "class"] });
        }
      }
      update();
    };

    // Watch only the body's direct children (cheap): that is where Zoho adds the bar.
    const bodyWatcher = new MutationObserver(findBar);
    bodyWatcher.observe(document.body, { childList: true });
    findBar();
    return () => {
      bodyWatcher.disconnect();
      barWatcher?.disconnect();
      unlock();
    };
  }, [enabled]);
}
