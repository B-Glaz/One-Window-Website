"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type TransitionDocument = Document & { startViewTransition?: (update: () => Promise<void>) => { finished: Promise<void> } };

/** Remembers where the visitor clicked so the aperture can open from that point. */
export function setAperturePoint(x: number, y: number) {
  document.documentElement.style.setProperty("--ax", `${Math.round(x)}px`);
  document.documentElement.style.setProperty("--ay", `${Math.round(y)}px`);
}

/** Opens each new page through a rounded window from the clicked link. Does nothing without browser support. */
export function ApertureTransitions() {
  const pathname = usePathname();
  const finishNavigation = useRef<(() => void) | null>(null);

  useEffect(() => {
    finishNavigation.current?.();
    finishNavigation.current = null;
  }, [pathname]);

  useEffect(() => {
    const doc = document as TransitionDocument;
    const onClick = (event: MouseEvent) => {
      if (!doc.startViewTransition || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const link = (event.target as Element | null)?.closest("a");
      if (!link || link.target || link.hasAttribute("download") || link.origin !== location.origin) return;
      if (link.pathname === location.pathname) return; // same-page anchors scroll instead

      setAperturePoint(event.clientX, event.clientY);
      const root = document.documentElement;
      root.classList.add("aperture-nav");
      const transition = doc.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            finishNavigation.current = resolve;
            window.setTimeout(resolve, 380); // never hold the screen long: a slow page simply arrives without the reveal
          }),
      );
      transition.finished.finally(() => root.classList.remove("aperture-nav"));
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
