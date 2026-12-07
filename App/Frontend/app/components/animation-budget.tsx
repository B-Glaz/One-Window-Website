"use client";

import { useEffect } from "react";

/**
 * Battery saver for decorative motion.
 *
 * Any animation that loops forever (floating particles, rotating rings, shimmer, drifting logo
 * strips…) is paused while it is off-screen and resumed when it scrolls back into view.
 * Nothing changes for what the visitor can see: on-screen motion plays exactly as designed.
 * Phones stop spending GPU frames (and battery) on things nobody is looking at.
 *
 * It finds these animations by itself, so new components need no extra code.
 */
const MARGIN = "120px"; // start again slightly before the element enters the screen

function endless(animation: Animation) {
  const timing = animation.effect?.getComputedTiming();
  return timing?.iterations === Infinity;
}

export function AnimationBudget() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || typeof document.getAnimations !== "function") return;

    const watched = new WeakSet<Element>();
    const visible = new WeakMap<Element, boolean>();

    const apply = (target: Element, onScreen: boolean) => {
      for (const animation of target.getAnimations()) {
        if (!endless(animation)) continue;
        if (onScreen && animation.playState === "paused") animation.play();
        else if (!onScreen && animation.playState === "running") animation.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target, entry.isIntersecting);
          apply(entry.target, entry.isIntersecting);
        }
      },
      { rootMargin: `${MARGIN} 0px` },
    );

    const scan = () => {
      for (const animation of document.getAnimations()) {
        if (!endless(animation)) continue;
        const target = (animation.effect as KeyframeEffect | null)?.target;
        if (!target) continue;
        if (!watched.has(target)) {
          watched.add(target);
          observer.observe(target);
        } else if (visible.get(target) === false) {
          apply(target, false); // a re-created animation on an off-screen element
        }
      }
    };

    // Rescan when content changes (route changes, lazy sections), at most twice a second.
    let pending = 0;
    const schedule = () => {
      if (pending) return;
      pending = window.setTimeout(() => {
        pending = 0;
        scan();
      }, 500);
    };
    const mutations = new MutationObserver(schedule);
    mutations.observe(document.body, { childList: true, subtree: true });
    scan();

    return () => {
      clearTimeout(pending);
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);
  return null;
}
