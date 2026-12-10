"use client";

import { orbitSpinEvent } from "./easter-eggs";
import { openCountryDirectory } from "./country-directory-link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
const countries = [
  {
    name: "USA",
    image: "/monuments/monument-usa.avif",
    href: "/countries/usa",
    accent: "orange",
  },
  {
    name: "UK",
    image: "/monuments/monument-uk.avif",
    href: "/countries/uk",
    accent: "periwinkle",
  },
  {
    name: "Australia",
    image: "/monuments/monument-australia.avif",
    href: "/countries/australia",
    accent: "aqua",
  },
  {
    name: "Singapore",
    image: "/monuments/monument-singapore.avif",
    href: "/countries/singapore",
    accent: "periwinkle",
  },
  {
    name: "Europe",
    image: "/monuments/monument-france.avif",
    href: "/countries/europe",
    accent: "aqua",
  },
  {
    name: "Ireland",
    image: "/monuments/monument-ireland.avif",
    href: "/countries/ireland",
    accent: "coral",
  },
  {
    name: "All countries",
    image: "/illustrations/all-countries-landmarks.avif",
    href: "/#destinations",
    accent: "orange",
    directory: true,
  },
];
const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));
const wrapPhase = (phase: number, length: number) =>
  ((phase + length / 2) % length + length) % length - length / 2;
export function CountryOrbit() {
  const section = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLAnchorElement | HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const last = countries.length - 1;
  const go = useCallback(
    (index: number) => setActive(((index % countries.length) + countries.length) % countries.length),
    [],
  );

  // Place cards at their target positions; CSS transitions handle the motion.
  useEffect(() => {
    cards.current.forEach((card, index) => {
      if (!card) return;
      const phase = wrapPhase(index - active, countries.length); // next card waits on the right
      const distance = Math.abs(phase);
      const visible = distance <= 1.08;
      card.style.setProperty("--phase", `${phase}`);
      card.style.setProperty("--y", `${Math.pow(distance, 1.6) * 92}px`);
      card.style.setProperty("--r", `${phase * 16}deg`);
      card.style.setProperty("--s", `${1 - Math.min(distance * 0.12, 0.24)}`);
      card.style.setProperty("--opacity", `${visible ? clamp(1.22 - distance) : 0}`);
      card.style.setProperty("--z", `${Math.round(10 - distance * 2)}`);
      card.style.pointerEvents = distance < 0.5 ? "auto" : "none";
      card.tabIndex = distance < 0.5 ? 0 : -1;
      card.setAttribute("aria-hidden", distance < 0.5 ? "false" : "true");
    });
  }, [active]);

  // Easter egg: five quick logo clicks spin the orbit and land on a surprise destination.
  useEffect(() => {
    const spin = () => {
      const target = Math.floor(Math.random() * countries.length);
      let step = 0;
      const total = countries.length + target;
      const tick = () => {
        step += 1;
        setActive((value) => (value >= last ? 0 : value + 1));
        if (step < total) window.setTimeout(tick, 60 + step * 6);
      };
      tick();
    };
    window.addEventListener(orbitSpinEvent, spin);
    return () => window.removeEventListener(orbitSpinEvent, spin);
  }, [last]);

  // Gentle auto-advance; pauses on hover/focus, hidden tabs and reduced motion.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((value) => (value >= last ? 0 : value + 1));
    }, 4200);
    return () => window.clearInterval(id);
  }, [paused, last]);

  return (
    <section
      ref={section}
      id="destinations"
      className="orbit-scroll"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(active + 1);
        if (event.key === "ArrowLeft") go(active - 1);
      }}
      onTouchStart={(event) => { touchX.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => {
        if (touchX.current === null) return;
        const dx = event.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <div className="orbit-sticky">
        <div className="particle-field" aria-hidden="true">
          {Array.from(
            {
              length: 22,
            },
            (_, index) => (
              <i
                key={index}
                style={
                  {
                    "--i": index,
                    "--px": `${(index * 43) % 97}%`,
                    "--py": `${12 + ((index * 31) % 74)}%`,
                  } as CSSProperties
                }
              />
            ),
          )}
        </div>
        <div className="shell orbit-heading">
          <h1>
            Study abroad, with your whole future in view.
          </h1>
          <p>
            Explore best-fit destinations, programmes and pathways with expert guidance at every decision.
          </p>
          <ul className="orbit-trust">
            <li>18+ years of guidance</li>
            <li>AIRC</li>
            <li>ICEF</li>
            <li>NAFSA</li>
          </ul>
        </div>
        <div className="orbit-stage" role="region" aria-roledescription="carousel" aria-label="Study destinations">
          {countries.map((country, index) => {
            const phase = wrapPhase(index, countries.length);
            const distance = Math.abs(phase);
            const visible = distance <= 1.08;
            const opacity = visible ? clamp(1.22 - distance) : 0;
            const style = {
              "--phase": phase,
              "--y": `${Math.pow(distance, 1.6) * 92}px`,
              "--r": `${phase * 16}deg`,
              "--s": `${1 - Math.min(distance * 0.12, 0.24)}`,
              "--opacity": opacity,
              "--z": Math.round(10 - distance * 2),
              pointerEvents: visible ? "auto" : "none",
            } as CSSProperties;
            const cardContent = (
              <>
                <span className="country-count">
                  <small>{country.name === "All countries" ? "Browse every" : "Student journeys"}</small>
                </span>
                <img
                  src={country.image}
                  loading={index === 0 ? "eager" : "lazy"}
                  // The centre card is what visitors see first; the side cards wait their turn so they
                  // don't share a slow phone connection with it.
                  fetchPriority={index === 0 ? "high" : "low"}
                  decoding={index === 0 ? "sync" : "async"}
                  alt={country.name === "All countries"
                    ? "Illustrated world atlas with destination pins and travel paths"
                    : `Stylised landmark representing ${country.name}`}
                />
                <span className="country-name">{country.name}</span>
                <span className="card-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </>
            );
            const cardProps = {
              className: `orbit-card ${country.accent}`,
              ref: (card: HTMLAnchorElement | HTMLButtonElement | null) => { cards.current[index] = card; },
              style,
              "aria-label": `Explore study options in ${country.name}`,
            } as const;
            return (
              <a
                key={country.name}
                {...cardProps}
                href={country.href}
                onClick={country.directory ? (event) => {
                  event.preventDefault();
                  openCountryDirectory();
                } : undefined}
              >
                {cardContent}
              </a>
            );
          })}
        </div>
        <div className="orbit-controls">
          <button type="button" className="orbit-nav" aria-label="Previous destination" onClick={() => go(active - 1)}>
            <ChevronLeft size={18} />
          </button>
          <div className="orbit-dots" role="group" aria-label="Choose destination">
            {countries.map((country, index) => (
              <button
                key={country.name}
                type="button"
                aria-pressed={index === active}
                aria-label={country.name}
                className={index === active ? "is-active" : undefined}
                onClick={() => go(index)}
              />
            ))}
          </div>
          <button type="button" className="orbit-nav" aria-label="Next destination" onClick={() => go(active + 1)}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
