"use client";

import { useState, type CSSProperties, type ImgHTMLAttributes } from "react";
import styles from "./media-image.module.css";

type MediaImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  fallbackLabel?: string;
  fit?: CSSProperties["objectFit"];
  position?: CSSProperties["objectPosition"];
};

/** An <img> that fades in over a soft placeholder once loaded, and shows a label if it fails. */
/** Loads lazily unless told otherwise: pass loading="eager" (and fetchPriority="high") for a hero above the fold. */
export function MediaImage({ alt, fallbackLabel = "Image coming soon", fit, position, style, className, loading = "lazy", ...props }: MediaImageProps) {
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");

  if (!props.src || state === "failed") {
    return <span className={styles.fallback} role="img" aria-label={alt || fallbackLabel}>{fallbackLabel}</span>;
  }

  return (
    <img
      {...props}
      ref={(img) => {
        if (img?.complete && img.naturalWidth > 0 && state === "loading") setState("loaded");
      }}
      alt={alt}
      loading={loading}
      decoding="async"
      className={[styles.image, className].filter(Boolean).join(" ")}
      data-loaded={state === "loaded" || undefined}
      onLoad={(event) => {
        setState("loaded");
        props.onLoad?.(event);
      }}
      onError={(event) => {
        setState("failed");
        props.onError?.(event);
      }}
      style={{ ...style, ...(fit ? { objectFit: fit } : {}), ...(position ? { objectPosition: position } : {}) }}
    />
  );
}
