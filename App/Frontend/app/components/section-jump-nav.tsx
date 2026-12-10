"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronRight, List } from "lucide-react";
import styles from "./section-jump-nav.module.css";

type SectionItem = readonly [label: string, id: string];

export function SectionJumpNav({
  activeSection,
  ariaLabel,
  items,
}: {
  activeSection: string;
  ariaLabel: string;
  items: readonly SectionItem[];
}) {
  const [expanded, setExpanded] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  // Keep the current section's link fully visible inside the scrolling strip.
  useEffect(() => {
    const strip = linksRef.current;
    const link = strip?.querySelector<HTMLElement>('[data-active="true"]');
    if (!strip || !link || !expanded) return;
    const left = link.offsetLeft - strip.offsetLeft - 14;
    const right = left + link.offsetWidth + 42;
    if (left < strip.scrollLeft || right > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    }
  }, [activeSection, expanded]);

  const clearCollapseTimer = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);

  const scheduleCollapse = useCallback(() => {
    clearCollapseTimer();
    timer.current = setTimeout(() => setExpanded(false), 5000);
  }, [clearCollapseTimer]);

  const open = useCallback(() => {
    setExpanded(true);
    scheduleCollapse();
  }, [scheduleCollapse]);

  useEffect(() => clearCollapseTimer, [clearCollapseTimer]);

  useEffect(() => {
    if (expanded) scheduleCollapse();
  }, [expanded, scheduleCollapse]);

  useEffect(() => {
    const collapseOnScroll = () => {
      clearCollapseTimer();
      setExpanded(false);
    };

    window.addEventListener("scroll", collapseOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", collapseOnScroll);
  }, [clearCollapseTimer]);

  return (
    <nav
      aria-label={ariaLabel}
      className={styles.nav}
      data-expanded={expanded}
      onFocus={open}
      onMouseEnter={open}
      onMouseLeave={scheduleCollapse}
      onPointerMove={expanded ? scheduleCollapse : undefined}
    >
      <button
        aria-expanded={expanded}
        aria-label="Go to section"
        className={styles.trigger}
        onClick={() => (expanded ? scheduleCollapse() : open())}
        type="button"
      >
        <List aria-hidden="true" size={17} />
        <span>Go to section</span>
      </button>

      <button
        aria-label={expanded ? "Collapse section navigation" : "Expand section navigation"}
        className={styles.toggle}
        onClick={() => {
          if (expanded) {
            clearCollapseTimer();
            setExpanded(false);
          } else {
            open();
          }
        }}
        type="button"
      >
        <ChevronRight
          aria-hidden="true"
          className={styles.chevron}
          data-expanded={expanded}
          size={19}
          strokeWidth={2}
        />
      </button>

      <div className={styles.links} aria-hidden={!expanded} ref={linksRef}>
        {items.map(([label, id]) => (
          <a
            aria-current={activeSection === id ? "location" : undefined}
            data-active={activeSection === id ? "true" : undefined}
            href={`#${id}`}
            key={id}
            onClick={scheduleCollapse}
            tabIndex={expanded ? 0 : -1}
          >
            {label}
          </a>
        ))}
      </div>

    </nav>
  );
}
