"use client";

import Link from "next/link";
import { ArrowLeft, ChevronDown, ChevronRight, Menu as MenuIcon, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { SearchButton } from "./site-search";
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
  onClose: () => void;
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
            onClick={onClose}
            tabIndex={open ? 0 : -1}
          >
            {text}
          </Link>
        ))}
      </div>
    </div>
  );
}

function CountryMenu({ open, onToggle, onClose }: { open: boolean; onToggle: () => void; onClose: () => void }) {
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    const openDirectory = () => setShowAll(true);
    window.addEventListener("ow:open-country-directory", openDirectory);
    return () => window.removeEventListener("ow:open-country-directory", openDirectory);
  }, []);
  const renderLinks = (links: NavLink[]) => links.map(([text, href]) => <Link href={href} key={`${text}-${href}`} onClick={onClose}>{text}</Link>);
  return <div className={`nav-menu nav-country-menu${open ? " is-open" : ""}`}>
    <button aria-expanded={open} className="nav-menu-trigger" onClick={onToggle} type="button">Countries <ChevronDown aria-hidden="true" size={14} strokeWidth={2.2} /></button>
    <div aria-hidden={!open} className="nav-menu-panel nav-country-panel">
      <div className="nav-country-primary">{renderLinks(countryLinks.slice(0, 4))}</div>
      <button className="nav-country-directory" type="button" aria-expanded={showAll} onClick={() => setShowAll((value) => !value)}>All countries <ChevronDown aria-hidden="true" size={15} /></button>
      {showAll ? <div className="nav-country-more"><span>Choose your destination</span><div className="nav-country-grid">{renderLinks(allCountryLinks)}</div></div> : null}
    </div>
  </div>;
}

const mobileSections = [
  ["About us", aboutLinks],
  ["Countries", allCountryLinks],
  ["Services", serviceLinks],
  ["Resources", resourceLinks],
  ["Events", eventLinks],
] as const;

function MobileMenu({ showThemeToggle }: { showThemeToggle: boolean }) {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<(typeof mobileSections)[number] | null>(null);
  // "All countries" links elsewhere on the site open this menu on its Countries screen (phones only).
  useEffect(() => {
    const openCountries = () => {
      if (!matchMedia("(max-width: 1100px)").matches) return;
      setOpen(true);
      setSection(mobileSections[1]);
    };
    window.addEventListener("ow:open-country-directory", openCountries);
    return () => window.removeEventListener("ow:open-country-directory", openCountries);
  }, []);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);

  const close = () => {
    if (menu.current?.contains(document.activeElement) && document.activeElement !== toggle.current) {
      toggle.current?.focus({ preventScroll: true });
    }
    setOpen(false);
    setSection(null);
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
          else setOpen(true);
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
            <Link className="nav-mobile-row nav-mobile-premium" href="/premium" onClick={close} tabIndex={open && !section ? 0 : -1}>
              <span>Premium Mentorship</span>
              <ChevronRight aria-hidden="true" size={17} />
            </Link>
            {/* On narrow phones the header has no room for this switch, so it lives here. */}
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
                <Link href={href} key={`${text}-${href}`} onClick={close} tabIndex={open && section ? 0 : -1}>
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
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navigation = useRef<HTMLElement>(null);
  useEffect(() => {
    const close = () => setOpenMenu(null);
    const onPointerDown = (event: PointerEvent) => {
      if (!navigation.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const onScroll = () => {
      if (window.scrollY > window.innerHeight / 2) close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  useEffect(() => {
    const openCountryDirectory = () => setOpenMenu("countries");
    window.addEventListener("ow:open-country-directory", openCountryDirectory);
    return () => window.removeEventListener("ow:open-country-directory", openCountryDirectory);
  }, []);
  return (
    <header className="site-header">
      <nav className="shell nav-pill" aria-label="Primary navigation" ref={navigation}>
        <Link className="brand" href="/">
          <img
            className="brand-logo brand-logo-light logo-desktop"
            src="/Logos/OW%20web%20desktop%20logos%20(200%20x%2040%20px)/OW%20Blue%20Logo%20desktop.png"
            alt="One Window"
          />
          <img
            className="brand-logo brand-logo-dark logo-desktop"
            src="/Logos/OW%20web%20desktop%20logos%20(200%20x%2040%20px)/OW%20White%20Logo%20desktop.png"
            alt=""
            aria-hidden="true"
          />
          <img
            className="brand-logo brand-logo-light logo-mobile"
            src="/Logos/OW%20web%20mobile%20logos%20(160%20x%2040%20px)/OW%20Blue%20Logo%20mobile.png"
            alt="One Window"
          />
          <img
            className="brand-logo brand-logo-dark logo-mobile"
            src="/Logos/OW%20web%20mobile%20logos%20(160%20x%2040%20px)/OW%20White%20Logo%20mobile.png"
            alt=""
            aria-hidden="true"
          />
        </Link>
        <div className="nav-links">
          <Menu
            label="About us"
            links={aboutLinks}
            open={openMenu === "about"}
            onToggle={() => setOpenMenu((current) => current === "about" ? null : "about")}
            onClose={() => setOpenMenu(null)}
          />
          <CountryMenu open={openMenu === "countries"} onToggle={() => setOpenMenu((current) => current === "countries" ? null : "countries")} onClose={() => setOpenMenu(null)} />
          <Menu
            label="Services"
            links={serviceLinks}
            open={openMenu === "services"}
            onToggle={() => setOpenMenu((current) => current === "services" ? null : "services")}
            onClose={() => setOpenMenu(null)}
          />
          <Menu
            label="Resources"
            links={resourceLinks}
            open={openMenu === "resources"}
            onToggle={() => setOpenMenu((current) => current === "resources" ? null : "resources")}
            onClose={() => setOpenMenu(null)}
          />
          <Menu
            label="Events"
            links={eventLinks}
            open={openMenu === "events"}
            onToggle={() => setOpenMenu((current) => current === "events" ? null : "events")}
            onClose={() => setOpenMenu(null)}
          />
          <Link className="nav-premium" href="/premium">
            Premium Mentorship
          </Link>
        </div>
        <div className="nav-actions">
          <SearchButton />
          {!disableThemeToggle ? <ThemeToggle /> : null}
          <Link className="nav-cta" href={counsellingHref}>Free consultation</Link>
        </div>
        <MobileMenu showThemeToggle={!disableThemeToggle} />
      </nav>
    </header>
  );
}
