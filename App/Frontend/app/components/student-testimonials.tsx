"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import { getYoutubeEmbed, getYoutubeThumbnail, getYoutubeVideoId } from "../content/media";
import { useOverlayState } from "../lib/use-url-state";
import { getTestimonials } from "../lib/content/testimonials";

const testimonials = getTestimonials();
import { MediaImage } from "./media-image";
import { PullToLoad } from "./pull-to-load";
import "./student-testimonials.css"; // rules only this component uses, split out of globals.css

const PAGE_SIZE = 3;
const storyCodes = testimonials.map((item) => getYoutubeVideoId(item.video)).filter(Boolean);

export function StudentTestimonials() {
  // ?story=<video id> opens the video confirmation; Back closes it.
  const story = useOverlayState("story", storyCodes);
  const selected = testimonials.find((item) => getYoutubeVideoId(item.video) === story.value) ?? null;
  const setSelected = (item: (typeof testimonials)[number] | null) => (item ? story.open(getYoutubeVideoId(item.video)) : story.close());
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sectionRef = useRef<HTMLDivElement>(null);
  const collapsing = useRef(false);
  const collapseTimer = useRef<number | null>(null);
  const collapseSnapshot = useRef<{
    anchor: Element | null;
    anchorTop: number;
    sectionOverflowAnchor: string;
    bodyOverflowAnchor: string;
    documentOverflowAnchor: string;
  } | null>(null);
  const visibleTestimonials = testimonials.slice(0, visibleCount);
  const hasMore = visibleCount < testimonials.length;

  useEffect(() => {
    if (!selected) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const collapseIfPassed = () => {
      if (collapseTimer.current !== null) window.clearTimeout(collapseTimer.current);
      collapseTimer.current = window.setTimeout(() => {
        collapseTimer.current = null;
        // Collapse as soon as the testimonial section has left the viewport,
        // while the short delay keeps the update out of active scroll momentum.
        if (collapsing.current || visibleCount <= PAGE_SIZE || section.getBoundingClientRect().bottom > 0) return;
        collapsing.current = true;
        // Prevent the browser's scroll anchoring from applying its own offset
        // while React removes the extra cards. The next section is used as a
        // visual anchor so the content already on screen stays stationary.
        const testimonialSection = section.closest("section");
        const anchor = testimonialSection?.nextElementSibling ?? null;
        collapseSnapshot.current = {
          anchor,
          anchorTop: anchor?.getBoundingClientRect().top ?? 0,
          sectionOverflowAnchor: section.style.overflowAnchor,
          bodyOverflowAnchor: document.body.style.overflowAnchor,
          documentOverflowAnchor: document.documentElement.style.overflowAnchor,
        };
        section.style.overflowAnchor = "none";
        document.body.style.overflowAnchor = "none";
        document.documentElement.style.overflowAnchor = "none";
        setVisibleCount(PAGE_SIZE);
      }, 180);
    };
    window.addEventListener("scroll", collapseIfPassed, { passive: true });
    return () => {
      window.removeEventListener("scroll", collapseIfPassed);
      if (collapseTimer.current !== null) window.clearTimeout(collapseTimer.current);
    };
  }, [visibleCount]);

  useLayoutEffect(() => {
    const snapshot = collapseSnapshot.current;
    const section = sectionRef.current;
    if (!snapshot || !section) return;

    if (snapshot.anchor) {
      const anchorDelta = snapshot.anchor.getBoundingClientRect().top - snapshot.anchorTop;
      if (anchorDelta !== 0) {
        window.scrollBy({ top: anchorDelta, left: 0, behavior: "instant" });
      }
    }

    collapseSnapshot.current = null;
    collapsing.current = false;

    // Keep anchoring disabled through the browser's next layout pass. Restoring
    // it immediately here lets Chrome apply a second, competing scroll offset.
    let restoreFrame = 0;
    let settleFrame = 0;
    restoreFrame = window.requestAnimationFrame(() => {
      settleFrame = window.requestAnimationFrame(() => {
        section.style.overflowAnchor = snapshot.sectionOverflowAnchor;
        document.body.style.overflowAnchor = snapshot.bodyOverflowAnchor;
        document.documentElement.style.overflowAnchor = snapshot.documentOverflowAnchor;
      });
    });

    return () => {
      window.cancelAnimationFrame(restoreFrame);
      window.cancelAnimationFrame(settleFrame);
      section.style.overflowAnchor = snapshot.sectionOverflowAnchor;
      document.body.style.overflowAnchor = snapshot.bodyOverflowAnchor;
      document.documentElement.style.overflowAnchor = snapshot.documentOverflowAnchor;
    };
  }, [visibleCount]);

  return (
    <div ref={sectionRef}>
      <div className="testimonial-grid">
        {visibleTestimonials.map((testimonial) => (
          <article className="glass testimonial-card" key={testimonial.video}>
            <button
              aria-label={`Play ${testimonial.name}'s student story`}
              className="testimonial-thumbnail"
              onClick={() => setSelected(testimonial)}
              type="button"
            >
              <MediaImage
                src={getYoutubeThumbnail(testimonial.video)}
                alt={`${testimonial.name} student story thumbnail`}
                loading="lazy"
              />
              <span className="testimonial-play" aria-hidden="true"><Play size={22} fill="currentColor" /></span>
            </button>
            <div>
              <p className="testimonial-name">{testimonial.name}</p>
              <span className="testimonial-outcome">{testimonial.outcome}</span>
            </div>
            <p className="testimonial-summary">{testimonial.summary}</p>
            <button className="testimonial-watch" type="button" onClick={() => setSelected(testimonial)}>
              <Play size={17} fill="currentColor" />
              <span>{testimonial.trustLine}</span>
              <ArrowUpRight size={17} />
            </button>
          </article>
        ))}
        {hasMore ? (
          <PullToLoad
            label="Load 3 more stories"
            onLoad={() => setVisibleCount((count) => Math.min(count + PAGE_SIZE, testimonials.length))}
            icon={<ArrowRight size={20} />}
          />
        ) : null}
      </div>
      {hasMore ? (
        <div className="testimonial-more">
          <button
            aria-expanded={visibleCount > PAGE_SIZE}
            className="button button-ghost"
            type="button"
            onClick={() => setVisibleCount((count) => Math.min(count + PAGE_SIZE, testimonials.length))}
          >
            Show more stories
          </button>
        </div>
      ) : null}

      {selected ? (
        <div className="testimonial-modal" role="presentation" onMouseDown={() => setSelected(null)}>
          <div
            aria-labelledby="testimonial-modal-title"
            aria-modal="true"
            className="testimonial-modal-card"
            onMouseDown={(event) => event.stopPropagation()}
            role="dialog"
          >
            <button aria-label="Close video confirmation" className="testimonial-modal-close" onClick={() => setSelected(null)} type="button">
              <X size={19} />
            </button>
            <h3 id="testimonial-modal-title">{selected.name}&apos;s student story</h3>
            <div className="testimonial-video-frame">
              <iframe
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                title={`${selected.name} student story`}
                src={getYoutubeEmbed(selected.video)}
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
