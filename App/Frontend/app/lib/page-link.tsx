import type { AnchorHTMLAttributes, Ref } from "react";

type PageLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  ref?: Ref<HTMLAnchorElement>;
  /** Accepted for drop-in compatibility with next/link; ignored. */
  prefetch?: boolean | null;
  scroll?: boolean;
  replace?: boolean;
};

/**
 * Plain page link. Every page is served as a ready-made file, so a normal browser
 * navigation is the fastest and cheapest path: no client router, no prefetch requests,
 * and the browser cache and offline worker apply. The aperture page transition is CSS
 * (cross-document view transitions), see aperture-transitions.tsx.
 */
export default function Link({ prefetch: _prefetch, scroll: _scroll, replace: _replace, ...props }: PageLinkProps) {
  return <a {...props} />;
}
