"use client";

import { useEffect } from "react";

/**
 * Zoho PageSense (heatmaps, session insights, A/B tests) for onewindow.co.in.
 *
 * • Runs only on the live domain, so local work and Vercel previews never pollute the data.
 * • The script address comes from NEXT_PUBLIC_PAGESENSE_SRC (set in Vercel), never hard-coded.
 * • Loads after the page is interactive. Zoho's snippet also hides the whole page until its
 *   script arrives (up to 10 seconds on a slow connection); that part is left out on purpose,
 *   so the site always appears immediately. Trade-off: an A/B test variant may swap in a moment
 *   after the original shows.
 */
const liveHosts = new Set(["onewindow.co.in", "www.onewindow.co.in"]);

export function ZohoPageSense() {
  useEffect(() => {
    const src = process.env.NEXT_PUBLIC_PAGESENSE_SRC;
    if (!src || !liveHosts.has(location.hostname) || document.getElementById("pagesense-script")) return;
    const conf = window as Window & { _ps_conf?: { version: string } };
    conf._ps_conf = { ...conf._ps_conf, version: "1.0" };
    const script = document.createElement("script");
    script.id = "pagesense-script";
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }, []);
  return null;
}
