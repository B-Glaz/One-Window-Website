"use client";

import { useEffect, useRef, useState } from "react";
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
  const title = label ?? (country ? `One Window ${country} counselling form` : "One Window Contact form");

  useEffect(() => {
    let referrer = window.location.href;

    if (referrer.length > 1800) {
      const queryIndex = referrer.indexOf("?");
      if (queryIndex > -1) referrer = referrer.slice(0, queryIndex);
      referrer = referrer.slice(0, 1800);
    }

    const iframeUrl = new URL(src);
    iframeUrl.searchParams.set("referrername", referrer);

    if (iframeRef.current && iframeRef.current.src !== iframeUrl.toString()) {
      iframeRef.current.src = iframeUrl.toString();
    }
  }, [src]);

  return (
    <div className={`zoho-form-shell ${styles.shell}`} data-loaded={loaded || undefined} style={height ? { height } : undefined}>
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
