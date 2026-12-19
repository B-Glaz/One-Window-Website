"use client";

import { useEffect, useRef, useState } from "react";
import { withReferrer, zohoHeight } from "@/app/lib/zoho-form";
import styles from "./zoho-contact-form.module.css";

const formUrl =
  "https://forms.zohopublic.in/onewindow/form/OneWindowContactform/formperma/4n9nj4fNP6XVi5nF9cYdZsGOZeVLOOfwaSoIJ-tud2k";

type ZohoContactFormProps = {
  country?: string;
  loading?: "eager" | "lazy";
  /** Another Zoho form (e.g. an event registration). Defaults to the main contact form. */
  formUrl?: string;
  /** Accessible name for the form, e.g. "NTU Coffee Chat | Hyderabad". */
  title?: string;
  /** Starting height before the form loads. */
  height?: number;
};

export function ZohoContactForm({ country = "", loading = "lazy", formUrl: src = formUrl, title: label, height }: ZohoContactFormProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [fitHeight, setFitHeight] = useState<number | null>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const title = label ?? (country ? `One Window ${country} counselling form` : "One Window Contact form");

  useEffect(() => {
    const address = withReferrer(src);
    if (iframeRef.current && iframeRef.current.src !== address) {
      iframeRef.current.src = address;
    }
  }, [src]);

  // Grow the frame to the form's real height, so the page scrolls instead of a small box inside it.
  // Zoho's own embed code does the same.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const next = zohoHeight(event, src);
      if (next) setFitHeight(next);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [src]);

  // "Free consultation" links (#consultation) land on the form itself, not on the text above it.
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell?.closest("#consultation")) return;
    const goToForm = (smooth: boolean) =>
      shell.scrollIntoView({ block: "start", behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href$='#consultation']");
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const url = new URL(link.href, location.href);
      if (url.pathname !== location.pathname) return; // another page: its own form handles the landing
      event.preventDefault();
      if (location.hash !== "#consultation") history.pushState(history.state, "", "#consultation");
      goToForm(true);
    };
    document.addEventListener("click", onClick, true);
    if (location.hash === "#consultation") requestAnimationFrame(() => goToForm(false));
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <div
      ref={shellRef}
      className={`zoho-form-shell ${styles.shell}`}
      data-loaded={loaded || undefined}
      data-fitted={fitHeight ? true : undefined}
      style={fitHeight ? ({ "--form-h": `${fitHeight}px` } as React.CSSProperties) : height ? { height } : undefined}
    >
      <div className={styles.skeleton} aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>
      <iframe
        ref={iframeRef}
        aria-label={title}
        frameBorder="0"
        loading={loading}
        onLoad={() => setLoaded(true)}
        src={src}
        title={title}
      />
    </div>
  );
}
