"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
const countries = [
  {
    name: "Dubai",
    image: "/monuments/monument-dubai.svg",
    href: "/countries/dubai",
    accent: "coral",
  },
  {
    name: "Europe",
    image: "/monuments/monument-germany.svg",
    href: "/countries/europe",
    accent: "aqua",
  },
  {
    name: "Singapore",
    image: "/monuments/monument-singapore.svg",
    href: "/countries/singapore",
    accent: "periwinkle",
  },
  {
    name: "Canada",
    image: "/monuments/monument-canada.svg",
    href: "/countries/canada",
    accent: "orange",
  },
  {
    name: "All countries",
    image: "/monuments/monument-france.svg",
    href: "/countries",
    accent: "aqua",
  },
];
const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));
export function CountryOrbit() {
  const section = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLAnchorElement | HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const node = section.current;
      if (!node) return;
      const range = node.offsetHeight - window.innerHeight;
      const progress =
        clamp(-node.getBoundingClientRect().top / Math.max(range, 1)) *
        (countries.length - 1);
      cards.current.forEach((card, index) => {
        if (!card) return;
        const phase = progress - index;
        const distance = Math.abs(phase);
        const visible = distance <= 1.08;
        card.style.setProperty("--phase", `${phase}`);
        card.style.setProperty("--y", `${Math.pow(distance, 1.6) * 92}px`);
        card.style.setProperty("--r", `${phase * 16}deg`);
        card.style.setProperty("--s", `${1 - Math.min(distance * 0.12, 0.24)}`);
        card.style.setProperty("--opacity", `${visible ? clamp(1.22 - distance) : 0}`);
        card.style.setProperty("--z", `${Math.round(10 - distance * 2)}`);
        card.style.pointerEvents = visible ? "auto" : "none";
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section ref={section} id="destinations" className="orbit-scroll">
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
            Study abroad, with your <span>whole future</span> in view.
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
        <div className="orbit-stage" aria-label="Study destinations">
          {countries.map((country, index) => {
            const phase = -index;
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
                <span className="country-index">0{index + 1}</span>
                <span className="country-count">
                  <small>{country.name === "More" ? "Browse every" : "Student journeys"}</small>
                </span>
                <img
                  src={country.image}
                  alt={`Stylised landmark representing ${country.name}`}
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
            return country.name === "All countries" ? (
              <button
                key={country.name}
                {...cardProps}
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("ow:open-country-directory"))}
              >
                {cardContent}
              </button>
            ) : (
              <a key={country.name} {...cardProps} href={country.href}>
                {cardContent}
              </a>
            );
          })}
        </div>
        <div className="scroll-cue">
          <span /> Scroll to explore
        </div>
      </div>
    </section>
  );
}
