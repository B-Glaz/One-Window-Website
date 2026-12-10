"use client";

import { useCallback, useEffect, useState } from "react";

/*
 * URL-backed UI state. Two kinds, one rule each:
 * - useQueryState: persistent view state (tab, filter, selection). Written with replaceState,
 *   so refresh and shared links restore the view without adding Back steps.
 * - useOverlayState: menus, dialogs and expanded panels. Opening pushes one entry, so Back closes it.
 * Only fixed UI codes belong here: never personal data or form input.
 */

const urlChangeEvent = "ow:url-state";
/** Back/Forward within a page, re-sent by aperture-transitions.tsx (see there). */
export const popStateEvent = "ow:popstate";

function readParam(name: string) {
  return new URLSearchParams(window.location.search).get(name);
}

function urlWith(name: string, value: string | null) {
  const url = new URL(window.location.href);
  if (value === null) url.searchParams.delete(name);
  else url.searchParams.set(name, value);
  return `${url.pathname}${url.search}${url.hash}`;
}

function writeUrl(href: string, mode: "push" | "replace") {
  if (href === `${window.location.pathname}${window.location.search}${window.location.hash}`) return;
  // Keep the router's own entry state so its Back/Forward handling keeps working.
  if (mode === "push") window.history.pushState(window.history.state, "", href);
  else window.history.replaceState(window.history.state, "", href);
  window.dispatchEvent(new Event(urlChangeEvent));
}

/** Subscribes to every URL change: Back/Forward, hash links and other url-state writers. */
function useUrlParam(name: string) {
  const [value, setValue] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => setValue(readParam(name));
    sync();
    window.addEventListener(popStateEvent, sync);
    window.addEventListener("hashchange", sync);
    window.addEventListener(urlChangeEvent, sync);
    return () => {
      window.removeEventListener(popStateEvent, sync);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener(urlChangeEvent, sync);
    };
  }, [name]);
  return value;
}

/**
 * Persistent view state in `?name=`. `allowed` lists the only values accepted from the URL;
 * anything else falls back, so a hand-edited link cannot put the view in an unknown state.
 */
export function useQueryState<T extends string>(name: string, fallback: T, allowed: readonly T[]) {
  const raw = useUrlParam(name);
  const value = raw !== null && (allowed as readonly string[]).includes(raw) ? (raw as T) : fallback;
  const setValue = useCallback(
    (next: T) => writeUrl(urlWith(name, next === fallback ? null : next), "replace"),
    [name, fallback],
  );
  return [value, setValue] as const;
}

/**
 * Overlay state in `?name=value`: opening pushes one history entry so Back closes it.
 * `close()` steps back when this page opened the overlay, otherwise just drops the param.
 * `closeForNavigation()` is for links inside the overlay: the next page replaces the overlay
 * entry, so Back from it returns to this page without the overlay reopening.
 */
const openOnly = ["open"] as const;

export function useOverlayState(name: string, values: readonly string[] = openOnly) {
  const raw = useUrlParam(name);
  const value = raw !== null && values.includes(raw) ? raw : null;

  const open = useCallback(
    (next: string = values[0]) => {
      const current = readParam(name);
      if (current === next) return;
      // Switching between overlays of the same kind replaces, so one Back still closes it.
      writeUrl(urlWith(name, next), current !== null && values.includes(current) ? "replace" : "push");
      window.history.replaceState({ ...window.history.state, owOverlay: name }, "");
    },
    [name, values],
  );

  const close = useCallback(() => {
    if (readParam(name) === null) return;
    if ((window.history.state as { owOverlay?: string } | null)?.owOverlay === name) {
      // Stepping back must not restore the old scroll position (it would yank the page mid-scroll).
      const previous = window.history.scrollRestoration;
      window.history.scrollRestoration = "manual";
      window.addEventListener(popStateEvent, () => setTimeout(() => (window.history.scrollRestoration = previous), 0), { once: true });
      window.history.back();
    } else writeUrl(urlWith(name, null), "replace");
  }, [name]);

  /** True when this page pushed the overlay entry: links inside should then navigate with `replace`. */
  const ownsEntry = useCallback(
    () => readParam(name) !== null && (window.history.state as { owOverlay?: string } | null)?.owOverlay === name,
    [name],
  );

  /** Call from a link inside the overlay. Returns true when the link should replace the overlay entry. */
  const closeForNavigation = useCallback(() => {
    if (ownsEntry()) return true;
    if (readParam(name) !== null) writeUrl(urlWith(name, null), "replace");
    return false;
  }, [name, ownsEntry]);

  return { value, isOpen: value !== null, open, close, closeForNavigation };
}
