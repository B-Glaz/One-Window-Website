"use client";

import { Plane } from "lucide-react";
import { useEffect, useRef } from "react";

/**
 * A small plane that now and then crosses the page background from one edge to the other.
 * Each flight picks a random height, direction and slight climb, then waits a random gap.
 * Decorative only: hidden from screen readers, never clickable, skipped under reduced motion,
 * and it waits while the tab is in the background (no battery spent when nobody is looking).
 */
const FIRST_DELAY = [3000, 8000]; // ms before the first flight
const GAP = [14000, 32000]; // ms between flights
const DURATION = [11000, 16000]; // ms for one crossing

const between = ([min, max]: number[]) => min + Math.random() * (max - min);

export function AmbientFlight() {
  const planeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const plane = planeRef.current;
    if (!plane || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let flight: Animation | null = null;

    const fly = () => {
      if (document.hidden) return schedule(GAP);
      const width = innerWidth;
      const leftToRight = Math.random() > 0.5;
      const startY = between([0.12, 0.7]) * innerHeight;
      const climb = between([-0.12, 0.06]) * innerHeight; // mostly a gentle climb
      const from = leftToRight ? -60 : width + 60;
      const to = leftToRight ? width + 60 : -60;
      // Point along the path (about 0deg going right, about 180deg going left).
      const heading = Math.atan2(climb, to - from) * (180 / Math.PI);

      flight = plane.animate(
        [
          { transform: `translate(${from}px, ${startY}px) rotate(${heading}deg)`, opacity: 0 },
          { opacity: 1, offset: 0.08 },
          { opacity: 1, offset: 0.92 },
          { transform: `translate(${to}px, ${startY + climb}px) rotate(${heading}deg)`, opacity: 0 },
        ],
        { duration: between(DURATION), easing: "linear" },
      );
      flight.onfinish = () => schedule(GAP);
    };

    const schedule = (range: number[]) => {
      clearTimeout(timer);
      timer = window.setTimeout(fly, between(range));
    };

    schedule(FIRST_DELAY);
    return () => {
      clearTimeout(timer);
      flight?.cancel();
    };
  }, []);

  return (
    <span className="ambient-flight" ref={planeRef}>
      <Plane size={18} strokeWidth={1.6} />
    </span>
  );
}
