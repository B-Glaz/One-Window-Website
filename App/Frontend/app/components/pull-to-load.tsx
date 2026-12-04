"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Phones only (see .pull-to-load in styles/polish.css): an arrow bubble after the last card of a
// horizontal swipe row. Tap it, or keep swiping past the end of the row: the bubble stretches with
// the finger (with resistance, like a rubber band) and, once pulled far enough, loads more on release.
// The bubble squashes on press and springs back.
const THRESHOLD = 64; // px of over-pull that loads more
const MAX = 120;

export function PullToLoad({ label, onLoad, icon }: { label: string; onLoad: () => void; icon: ReactNode }) {
  const bubble = useRef<HTMLButtonElement>(null);

  // Load, then glide the row to the first new card so the next stories are right there to swipe.
  // The bubble stays last in the row, so it is waiting again at the new end.
  const load = () => {
    const row = bubble.current?.parentElement?.parentElement;
    if (!row) return onLoad();
    const firstNew = row.children.length - 1; // the new cards are inserted where the bubble is now
    const from = row.scrollLeft;
    // Snapping is paused while the cards arrive: otherwise the browser re-snaps the row the moment
    // they are inserted, a sudden jump before the glide.
    row.style.scrollSnapType = "none";
    onLoad();
    requestAnimationFrame(() => {
      row.scrollLeft = from; // hold the view exactly where the finger left it
      requestAnimationFrame(() => {
        const card = row.children[firstNew] as HTMLElement | undefined;
        const restoreSnap = () => (row.style.scrollSnapType = "");
        if (!card) return restoreSnap();
        const padding = parseFloat(getComputedStyle(row).scrollPaddingInlineStart) || 0;
        const left = row.scrollLeft + card.getBoundingClientRect().left - row.getBoundingClientRect().left - padding;
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        row.scrollTo({ left, behavior: still ? "auto" : "smooth" });
        if (still) return restoreSnap();
        // Snap comes back once the glide has settled (scrollend, with a fallback for older browsers).
        const done = () => {
          row.removeEventListener("scrollend", done);
          window.clearTimeout(fallback);
          restoreSnap();
        };
        const fallback = window.setTimeout(done, 900);
        row.addEventListener("scrollend", done);
      });
    });
  };

  useEffect(() => {
    const button = bubble.current;
    const row = button?.parentElement?.parentElement; // button → .pull-to-load → swipe row
    if (!button || !row) return;
    let startX = 0;
    let pulling = false;
    let pull = 0;

    const atEnd = () => row.scrollLeft + row.clientWidth >= row.scrollWidth - 2;
    const set = (value: number) => {
      pull = value;
      button.style.setProperty("--pull", String(value / MAX));
      button.classList.toggle("is-armed", value >= THRESHOLD);
    };
    const onStart = (event: TouchEvent) => {
      startX = event.touches[0].clientX;
      pulling = false;
      button.classList.remove("is-releasing");
    };
    const onMove = (event: TouchEvent) => {
      const dx = startX - event.touches[0].clientX; // positive = swiping further left
      if (!pulling) {
        if (dx > 0 && atEnd()) {
          pulling = true;
          startX = event.touches[0].clientX;
        }
        return;
      }
      // Rubber band: the further you pull, the less it gives.
      const over = Math.max(0, startX - event.touches[0].clientX);
      set(MAX * (1 - Math.exp(-over / 140)));
    };
    const onEnd = () => {
      if (!pulling) return;
      pulling = false;
      const loads = pull >= THRESHOLD;
      button.classList.add("is-releasing");
      set(0);
      if (loads) load();
    };
    row.addEventListener("touchstart", onStart, { passive: true });
    row.addEventListener("touchmove", onMove, { passive: true });
    row.addEventListener("touchend", onEnd);
    row.addEventListener("touchcancel", onEnd);
    return () => {
      row.removeEventListener("touchstart", onStart);
      row.removeEventListener("touchmove", onMove);
      row.removeEventListener("touchend", onEnd);
      row.removeEventListener("touchcancel", onEnd);
    };
  });

  return (
    <div className="pull-to-load">
      <button ref={bubble} type="button" aria-label={label} onClick={load}>
        {icon}
      </button>
    </div>
  );
}
