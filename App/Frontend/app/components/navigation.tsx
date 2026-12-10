"use client";

import Link from "next/link";
import { ArrowLeft, ChevronDown, ChevronRight, Menu as MenuIcon, Phone, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useOverlayState } from "../lib/use-url-state";
import "./keep-client-navigation";
import { ThemeToggle } from "./theme-toggle";
import { SearchButton, openSearchEvent } from "./site-search";
import { aboutLinks, allCountryLinks, countryLinks, eventLinks, resourceLinks, serviceLinks, type NavLink } from "../navigation/config";
function Menu({
  label,
  links,
  open,
  onToggle,
  onClose,
}: {
  label: string;
  links: NavLink[];
  open: boolean;
  onToggle: () => void;
  onClose: (event: MouseEvent, href: string) => void;
}) {
  return (
    <div className={`nav-menu${open ? " is-open" : ""}`}>
      <button
        aria-expanded={open}
        className="nav-menu-trigger"
        onClick={onToggle}
        type="button"
      >
        {label}
        <ChevronDown aria-hidden="true" size={14} strokeWidth={2.2} />
      </button>
      <div aria-hidden={!open} className="nav-menu-panel">
        {links.map(([text, href]) => (
          <Link
            className={[
              href === "/countries" ? "nav-directory-link" : "",
              href === "/for-foreign-universities" ? "nav-section-start" : "",
            ].filter(Boolean).join(" ") || undefined}
            href={href}
            key={`${text}-${href}`}
            onClick={(event) => onClose(event, href)}
            tabIndex={open ? 0 : -1}
          >
            {text}
          </Link>
        ))}
      </div>
    </div>
  );
}

function CountryMenu({ open, onToggle, onClose }: { open: boolean; onToggle: () => void; onClose: (event: MouseEvent, href: string) => void }) {
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    const openDirectory = () => setShowAll(true);
    window.addEventListener("ow:open-country-directory", openDirectory);
    return () => window.removeEventListener("ow:open-country-directory", openDirectory);
  }, []);
  const renderLinks = (links: NavLink[]) => links.map(([text, href]) => <Link href={href} key={`${text}-${href}`} onClick={(event) => onClose(event, href)}>{text}</Link>);
  return <div className={`nav-menu nav-country-menu${open ? " is-open" : ""}`}>
    <button aria-expanded={open} className="nav-menu-trigger" onClick={onToggle} type="button">Countries <ChevronDown aria-hidden="true" size={14} strokeWidth={2.2} /></button>
    <div aria-hidden={!open} className="nav-menu-panel nav-country-panel">
      <div className="nav-country-primary">{renderLinks(countryLinks.slice(0, 4))}</div>
      <button className="nav-country-directory" type="button" aria-expanded={showAll} onClick={() => setShowAll((value) => !value)}>All countries <ChevronDown aria-hidden="true" size={15} /></button>
      {showAll ? <div className="nav-country-more"><span>Choose your destination</span><div className="nav-country-grid">{renderLinks(allCountryLinks)}</div></div> : null}
    </div>
  </div>;
}

const sectionCode = (label: string) => label.toLowerCase().replace(/\s+/g, "-");

const mobileSections = [
  ["About us", aboutLinks],
  ["Countries", allCountryLinks],
  ["Services", serviceLinks],
  ["Resources", resourceLinks],
  ["Events", eventLinks],
] as const;

function MobileMenu({ showThemeToggle }: { showThemeToggle: boolean }) {
  // ?nav=menu opens the menu; ?nav=<section> opens it on that section. Back closes or steps up.
  const router = useRouter();
  const overlay = useOverlayState("nav", ["menu", ...mobileSections.map((item) => sectionCode(item[0]))]);
  const open = overlay.isOpen;
  const section = mobileSections.find((item) => sectionCode(item[0]) === overlay.value) ?? null;
  const setSection = (item: (typeof mobileSections)[number] | null) => overlay.open(item ? sectionCode(item[0]) : "menu");
  // "All countries" links elsewhere on the site open this menu on its Countries screen (phones only).
  useEffect(() => {
    const openCountries = () => {
      if (!matchMedia("(max-width: 1100px)").matches) return;
      overlay.open(sectionCode(mobileSections[1][0]));
    };
    window.addEventListener("ow:open-country-directory", openCountries);
    return () => window.removeEventListener("ow:open-country-directory", openCountries);
  }, [overlay.open]);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);

  const close = () => {
    if (menu.current?.contains(document.activeElement) && document.activeElement !== toggle.current) {
      toggle.current?.focus({ preventScroll: true });
    }
    overlay.close();
  };
  const follow = (event: MouseEvent, href: string) => {
    if (overlay.closeForNavigation()) {
      event.preventDefault();
      router.replace(href);
    }
  };

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!menu.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const onScroll = () => close();
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className={`nav-mobile-menu${open ? " is-open" : ""}`} ref={menu}>
      <button
        aria-controls="mobile-navigation-panel"
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="nav-mobile-toggle"
        onClick={() => {
          if (open) close();
          else overlay.open("menu");
        }}
        type="button"
        ref={toggle}
      >
        {open ? <X aria-hidden="true" size={19} /> : <MenuIcon aria-hidden="true" size={19} />}
      </button>
      <div aria-hidden={!open} className="nav-mobile-panel" id="mobile-navigation-panel">
        <div className={`nav-mobile-track${section ? " is-nested" : ""}`}>
          <div className="nav-mobile-screen" aria-hidden={Boolean(section)}>
            <p className="nav-mobile-label">Menu</p>
            {mobileSections.map((item) => (
              <button
                className="nav-mobile-row"
                key={item[0]}
                onClick={() => {
                  setSection(item);
                  requestAnimationFrame(() => back.current?.focus({ preventScroll: true }));
                }}
                tabIndex={open && !section ? 0 : -1}
                type="button"
              >
                <span>{item[0]}</span>
                <ChevronRight aria-hidden="true" size={17} />
              </button>
            ))}
            <Link className="nav-mobile-row nav-mobile-premium" href="/premium" onClick={(event) => follow(event, "/premium")} tabIndex={open && !section ? 0 : -1}>
              <span>Premium Mentorship</span>
              <ChevronRight aria-hidden="true" size={17} />
            </Link>
            {/* On phones the header keeps only logo, call and menu: search and the theme switch live here. */}
            <button
              className="nav-mobile-row nav-mobile-search"
              onClick={() => {
                close();
                // Closing the menu steps history back; open search once that has settled.
                window.setTimeout(() => window.dispatchEvent(new Event(openSearchEvent)), 350);
              }}
              tabIndex={open && !section ? 0 : -1}
              type="button"
            >
              <span>Search</span>
              <Search aria-hidden="true" size={17} />
            </button>
            {showThemeToggle ? (
              <div className="nav-mobile-theme">
                <span>Dark mode</span>
                <ThemeToggle />
              </div>
            ) : null}
          </div>
          <div className="nav-mobile-screen nav-mobile-nested" aria-hidden={!section}>
            <button className="nav-mobile-back" onClick={() => setSection(null)} ref={back} tabIndex={open && section ? 0 : -1} type="button">
              <ArrowLeft aria-hidden="true" size={17} />
              Back
            </button>
            <h2>{section?.[0] ?? "Menu"}</h2>
            <div className="nav-mobile-options">
              {section?.[1].map(([text, href]) => (
                <Link href={href} key={`${text}-${href}`} onClick={(event) => follow(event, href)} tabIndex={open && section ? 0 : -1}>
                  <span>{text}</span>
                  <ChevronRight aria-hidden="true" size={16} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Primary Navigation ───

export function Navigation({ disableThemeToggle = false, counsellingHref = "/#consultation" }: { disableThemeToggle?: boolean; counsellingHref?: string } = {}) {
  // ?menu=<name> keeps the open dropdown in the URL; Back closes it.
  const router = useRouter();
  const menuState = useOverlayState("menu", ["about", "countries", "services", "resources", "events"]);
  const openMenu = menuState.value;
  const { open: openOverlay, close: closeOverlay } = menuState;
  const toggleMenu = (name: string) => (openMenu === name ? closeOverlay() : openOverlay(name));
  const closeForLink = (event: MouseEvent, href: string) => {
    if (menuState.closeForNavigation()) {
      event.preventDefault();
      router.replace(href);
    }
  };
  const navigation = useRef<HTMLElement>(null);
  // Where the page was when the current menu opened (set only when the open menu changes,
  // not on every re-render, or the scroll distance keeps resetting).
  const openedAtRef = useRef(0);
  useEffect(() => {
    openedAtRef.current = window.scrollY;
  }, [openMenu]);
  useEffect(() => {
    const close = closeOverlay;
    const onPointerDown = (event: PointerEvent) => {
      if (!navigation.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    // Close an open menu as soon as the page scrolls a little from where it was opened.
    const onScroll = () => {
      if (openMenu === null || Math.abs(window.scrollY - openedAtRef.current) <= 24) return;
      // Hide the panel at once, but leave the URL (a history step) until scrolling stops:
      // stepping history mid-scroll interrupts the browser's smooth scroll and makes it stutter.
      const header = navigation.current;
      if (!header || header.classList.contains("nav-closing-on-scroll")) return;
      header.classList.add("nav-closing-on-scroll");
      let idle = 0;
      const finish = () => {
        window.removeEventListener("scroll", wait);
        close();
        setTimeout(() => header.classList.remove("nav-closing-on-scroll"), 50);
      };
      const wait = () => {
        clearTimeout(idle);
        idle = window.setTimeout(finish, 180);
      };
      window.addEventListener("scroll", wait, { passive: true });
      wait();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [closeOverlay, openMenu]);
  useEffect(() => {
    const openCountryDirectory = () => {
      if (!matchMedia("(max-width: 1100px)").matches) openOverlay("countries");
    };
    window.addEventListener("ow:open-country-directory", openCountryDirectory);
    return () => window.removeEventListener("ow:open-country-directory", openCountryDirectory);
  }, [openOverlay]);
  return (
    <header className="site-header">
      <nav className="shell nav-pill" aria-label="Primary navigation" ref={navigation}>
        <Link className="brand" href="/">
          {/* Four variants (light/dark x desktop/phone); CSS shows one. loading="lazy" means the
              hidden ones are never downloaded. */}
          <img
            className="brand-logo brand-logo-light logo-desktop"
            loading="lazy"
            src="/Logos/OW%20web%20desktop%20logos%20(200%20x%2040%20px)/OW%20Blue%20Logo%20desktop.avif"
            alt="One Window"
          />
          <img
            className="brand-logo brand-logo-dark logo-desktop"
            loading="lazy"
            src="/Logos/OW%20web%20desktop%20logos%20(200%20x%2040%20px)/OW%20White%20Logo%20desktop.avif"
            alt=""
            aria-hidden="true"
          />
          <img
            className="brand-logo brand-logo-light logo-mobile"
            loading="lazy"
            src="/Logos/OW%20web%20mobile%20logos%20(160%20x%2040%20px)/OW%20Blue%20Logo%20mobile.avif"
            alt="One Window"
          />
          <img
            className="brand-logo brand-logo-dark logo-mobile"
            loading="lazy"
            src="/Logos/OW%20web%20mobile%20logos%20(160%20x%2040%20px)/OW%20White%20Logo%20mobile.avif"
            alt=""
            aria-hidden="true"
          />
        </Link>
        <div className="nav-links">
          <Menu
            label="About us"
            links={aboutLinks}
            open={openMenu === "about"}
            onToggle={() => toggleMenu("about")}
            onClose={closeForLink}
          />
          <CountryMenu open={openMenu === "countries"} onToggle={() => toggleMenu("countries")} onClose={closeForLink} />
          <Menu
            label="Services"
            links={serviceLinks}
            open={openMenu === "services"}
            onToggle={() => toggleMenu("services")}
            onClose={closeForLink}
          />
          <Menu
            label="Resources"
            links={resourceLinks}
            open={openMenu === "resources"}
            onToggle={() => toggleMenu("resources")}
            onClose={closeForLink}
          />
          <Menu
            label="Events"
            links={eventLinks}
            open={openMenu === "events"}
            onToggle={() => toggleMenu("events")}
            onClose={closeForLink}
          />
          <Link className="nav-premium" href="/premium">
            Premium Mentorship
          </Link>
        </div>
        <div className="nav-actions">
          <SearchButton />
          {!disableThemeToggle ? <ThemeToggle /> : null}
          <Link className="nav-cta" href={counsellingHref}>Free consultation</Link>
          {/* Phones: a call button takes the place of search, theme and Free consultation. */}
          <a className="nav-call" href="tel:+919154898944" aria-label="Call One Window on +91 91548 98944">
            <Phone aria-hidden="true" size={18} />
          </a>
        </div>
        <MobileMenu showThemeToggle={!disableThemeToggle} />
      </nav>
    </header>
  );
}
