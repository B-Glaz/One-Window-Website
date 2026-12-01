"use client";

import { Command } from "cmdk";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import articles from "../lib/content/generated/search.json" with { type: "json" };
import {
  aboutLinks,
  additionalServiceLinks,
  allCountryLinks,
  countryLinks,
  eventLinks,
  resourceLinks,
  serviceLinks,
  type NavLink,
} from "../navigation/config";

export const openSearchEvent = "ow-open-search";

type Entry = { title: string; href: string; group: string; hint?: string; text?: string };

const fromNav = (group: string, links: NavLink[]): Entry[] => links.map(([title, href]) => ({ title, href, group }));
const unique = (entries: Entry[]) => [...new Map(entries.map((entry) => [entry.href, entry])).values()];

const entries: Entry[] = unique([
  ...fromNav("Countries", [...countryLinks, ...allCountryLinks]),
  ...fromNav("Services", [...serviceLinks, ...additionalServiceLinks]),
  ...fromNav("About One Window", aboutLinks),
  ...fromNav("Resources", resourceLinks),
  ...fromNav("Events", eventLinks),
  { title: "Premium mentorship", href: "/premium", group: "Services" },
  ...(articles as Entry[]),
]);
const groups = [...new Set(entries.map((entry) => entry.group))];

/** The search button for the navigation bar. */
export function SearchButton() {
  return (
    <button type="button" className="site-search-trigger" aria-label="Search the site" onClick={() => window.dispatchEvent(new Event(openSearchEvent))}>
      <Search size={16} aria-hidden="true" />
      <kbd>⌘K</kbd>
    </button>
  );
}

/** ⌘K / Ctrl+K search across countries, services and every article. */
export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(openSearchEvent, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(openSearchEvent, onOpen);
    };
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <Command.Dialog open={open} onOpenChange={setOpen} label="Search One Window" className="site-search" overlayClassName="site-search-overlay">
      <div className="site-search-field">
        <Search size={18} aria-hidden="true" />
        <Command.Input placeholder="Search countries, services and articles" />
        <kbd>Esc</kbd>
      </div>
      <Command.List className="site-search-list">
        <Command.Empty>No matches. Try a country name, “visa” or “scholarship”.</Command.Empty>
        {groups.map((group) => (
          <Command.Group heading={group} key={group}>
            {entries
              .filter((entry) => entry.group === group)
              .map((entry) => (
                <Command.Item key={entry.href} value={`${entry.title} ${entry.hint ?? ""} ${entry.text ?? ""}`} onSelect={() => go(entry.href)}>
                  <span>{entry.title}</span>
                  {entry.hint ? <small>{entry.hint}</small> : null}
                </Command.Item>
              ))}
          </Command.Group>
        ))}
      </Command.List>
    </Command.Dialog>
  );
}
