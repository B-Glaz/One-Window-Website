"use client";

import { useEffect } from "react";
import { popStateEvent } from "../lib/use-url-state";

/** Remembers where the visitor clicked so the aperture can open from that point. */
export function setAperturePoint(x: number, y: number) {
  document.documentElement.style.setProperty("--ax", `${Math.round(x)}px`);
  document.documentElement.style.setProperty("--ay", `${Math.round(y)}px`);
}

const pointKey = "ow:aperture";

/**
 * Runs in <head> of every page, before first paint: plays the aperture on the arriving page
 * (cross-document view transition, enabled in aperture.css) from the point clicked on the
 * previous page. Back/Forward and typed URLs arrive without it. Static string, no input.
 */
export const apertureRevealScript = `addEventListener("pagereveal",function(e){var t=e.viewTransition;if(!t)return;t.ready.catch(function(){});t.finished.catch(function(){});t.updateCallbackDone.catch(function(){});var p=sessionStorage.getItem("${pointKey}");sessionStorage.removeItem("${pointKey}");if(!p){t.skipTransition();return}var r=document.documentElement,a=p.split(",");r.style.setProperty("--ax",a[0]+"px");r.style.setProperty("--ay",a[1]+"px");r.classList.add("aperture-nav");t.finished.finally(function(){r.classList.remove("aperture-nav")})})`;

/**
 * Speculation rules: when a visitor holds the pointer on a link (~200 ms) or presses it, Chrome
 * and Edge start opening that page in the background, so the click lands instantly. Pages are
 * static files, so this costs nothing on Cloudflare. Thank-you pages, /api, the CMS and links
 * with a query string are never prepared. Other browsers ignore it.
 */
export const speculationRules = "{\"prerender\": [{\"where\": {\"and\": [{\"href_matches\": \"/*\"}, {\"not\": {\"href_matches\": [\"/api/*\", \"/keystatic*\", \"/*thank-you*\", \"/*\\\\?*\"]}}, {\"not\": {\"selector_matches\": \"[download], [target], [rel~=nofollow]\"}}]}, \"eagerness\": \"moderate\"}]}";

if (typeof window !== "undefined") {
  // Pages are separate documents, so Back/Forward inside one page only ever changes our own
  // URL state (menus, search, tabs). The framework's client router would answer it by fetching
  // page data that ready-made pages don't have, so it is re-sent as ow:popstate instead.
  window.addEventListener(
    "popstate",
    (event) => {
      event.stopImmediatePropagation();
      window.dispatchEvent(new PopStateEvent(popStateEvent, { state: event.state }));
    },
    true,
  );
}

/** Records the click point of a link to another page of this site. */
export function ApertureTransitions() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest("a");
      if (!link || link.target || link.hasAttribute("download") || link.origin !== location.origin || link.pathname === location.pathname) return;
      sessionStorage.setItem(pointKey, `${Math.round(event.clientX)},${Math.round(event.clientY)}`);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
