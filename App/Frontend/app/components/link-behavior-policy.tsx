"use client";

import { useEffect } from "react";

const firstPartyHosts = new Set([
  "onewindow.co",
  "www.onewindow.co",
  "ow-web-phase-1.vercel.app",
]);

function applyLinkPolicy(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute("href");

  if (!href || href.startsWith("#") || (href.startsWith("/") && !href.startsWith("//")) || href.startsWith("mailto:") || href.startsWith("tel:")) {
    anchor.removeAttribute("target");
    return;
  }

  let destination: URL;
  try {
    destination = new URL(href, window.location.href);
  } catch {
    return;
  }

  if (!["http:", "https:"].includes(destination.protocol)) return;

  const isFirstParty =
    destination.origin === window.location.origin ||
    firstPartyHosts.has(destination.hostname.toLowerCase()) ||
    destination.hostname.toLowerCase().endsWith(".onewindow.co");

  if (isFirstParty) {
    anchor.removeAttribute("target");
    return;
  }

  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
}

function applyPolicyWithin(root: Document | HTMLElement) {
  if (root instanceof HTMLAnchorElement) applyLinkPolicy(root);
  root.querySelectorAll<HTMLAnchorElement>("a[href]").forEach(applyLinkPolicy);
}

export function LinkBehaviorPolicy() {
  useEffect(() => {
    applyPolicyWithin(document);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) applyPolicyWithin(node);
        });

        if (mutation.type === "attributes" && mutation.target instanceof HTMLAnchorElement) {
          applyLinkPolicy(mutation.target);
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["href"],
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
