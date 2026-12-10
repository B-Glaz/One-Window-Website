"use client";

import Link from "@/app/lib/page-link";
import type { ReactNode } from "react";

/** The event the top navigation listens for: open "Countries" with "All countries" expanded. */
export const COUNTRY_DIRECTORY_EVENT = "ow:open-country-directory";

/** Opens the navigation's country list (desktop dropdown, or the mobile menu's Countries screen). */
export function openCountryDirectory() {
  document.documentElement.removeAttribute("data-nav-hidden"); // bring the navigation back if it tucked away on scroll
  window.dispatchEvent(new CustomEvent(COUNTRY_DIRECTORY_EVENT));
}

/**
 * A link that opens the navigation's "All countries" list instead of a separate page.
 * Without JavaScript it falls back to the homepage destinations section.
 */
export function CountryDirectoryLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <Link
      href="/#destinations"
      className={className}
      onClick={(event) => {
        event.preventDefault();
        openCountryDirectory();
      }}
    >
      {children}
    </Link>
  );
}
