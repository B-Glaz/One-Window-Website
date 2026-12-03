"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { startLiquidNavLens, startMenuGlide } from "./liquid-nav-lens";

const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const awayTitle = "Your future is still in view · One Window";

/** Hides the nav while scrolling down; never while a menu is open or focus is inside it. */
function navOnScroll() {
  const root = document.documentElement;
  let last = scrollY;
  const onScroll = () => {
    const y = scrollY;
    const header = document.querySelector(".site-header");
    const busy = header?.querySelector('[aria-expanded="true"]') || header?.contains(document.activeElement);
    if (y < 80 || y < last - 4 || busy) root.removeAttribute("data-nav-hidden");
    else if (y > last + 4) root.setAttribute("data-nav-hidden", "");
    last = y;
  };
  addEventListener("scroll", onScroll, { passive: true });
  return () => {
    removeEventListener("scroll", onScroll);
    root.removeAttribute("data-nav-hidden");
  };
}

/** A thin line at the top of articles showing how far you have read. */
function readingProgress(pathname: string) {
  if (!pathname.startsWith("/blog/")) return () => {};
  const bar = document.createElement("div");
  bar.className = "reading-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty("--progress", String(max > 0 ? Math.min(1, scrollY / max) : 0));
  };
  update();
  addEventListener("scroll", update, { passive: true });
  return () => {
    removeEventListener("scroll", update);
    bar.remove();
  };
}

/** Soft light follows the pointer on glass cards; primary buttons lean toward it. */
function pointerDetails() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const onMove = (event: PointerEvent) => {
    const target = event.target as Element | null;
    const card = target?.closest<HTMLElement>(".glass, .blog-card, .step-card, .testimonial-card");
    if (card) {
      const box = card.getBoundingClientRect();
      card.style.setProperty("--px", `${event.clientX - box.left}px`);
      card.style.setProperty("--py", `${event.clientY - box.top}px`);
    }
    const magnet = target?.closest<HTMLElement>(".button-primary, .nav-cta");
    document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      if (el === magnet) return;
      el.removeAttribute("data-magnetic");
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
    });
    if (magnet && !reduceMotion()) {
      const box = magnet.getBoundingClientRect();
      const dx = (event.clientX - (box.left + box.width / 2)) / box.width;
      const dy = (event.clientY - (box.top + box.height / 2)) / box.height;
      magnet.setAttribute("data-magnetic", "");
      magnet.style.setProperty("--mx", `${(dx * 4).toFixed(1)}px`);
      magnet.style.setProperty("--my", `${(dy * 4).toFixed(1)}px`);
    }
  };
  addEventListener("pointermove", onMove, { passive: true });
  return () => removeEventListener("pointermove", onMove);
}

/** Stats count up once when first seen. The real number stays readable to screen readers and search. */
function countUp() {
  if (reduceMotion()) return () => {};
  const targets = [...document.querySelectorAll<HTMLElement>(".strategy-proof-item strong")];
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const el = entry.target as HTMLElement;
      const text = el.textContent ?? "";
      const match = text.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
      if (!match) continue;
      const [, before, number, after] = match;
      const end = Number(number);
      el.setAttribute("aria-label", text);
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1100);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${before}${Math.round(end * eased)}${after}`;
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = text;
      };
      requestAnimationFrame(step);
    }
  }, { threshold: 0.6 });
  targets.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

/** When the visitor switches tabs, the tab title gently calls them back. */
function awayTabTitle() {
  let saved = document.title;
  const onVisibility = () => {
    if (document.hidden) {
      saved = document.title;
      document.title = awayTitle;
    } else if (document.title === awayTitle) {
      document.title = saved;
    }
  };
  document.addEventListener("visibilitychange", onVisibility);
  return () => document.removeEventListener("visibilitychange", onVisibility);
}

export function SiteDetails() {
  const pathname = usePathname();

  useEffect(() => {
    const cleanups = [navOnScroll(), pointerDetails(), awayTabTitle(), startLiquidNavLens(), startMenuGlide()];
    return () => cleanups.forEach((stop) => stop());
  }, []);

  useEffect(() => {
    const cleanups = [readingProgress(pathname), countUp()];
    return () => cleanups.forEach((stop) => stop());
  }, [pathname]);

  return null;
}
