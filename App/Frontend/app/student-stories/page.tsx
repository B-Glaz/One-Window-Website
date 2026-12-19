"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Navigation } from "../components/navigation";
import { popStateEvent } from "../lib/use-url-state";
import "./student-stories.css"; // rules only this component uses, split out of globals.css

// ─── Types and Configuration ───

type Student = {
  name: string;
  country: string;
  university: string;
  program: string;
};
type Person = {
  name: string;
  offers: Student[];
};

const pageSize = 24;

function groupByName(rows: Student[]) {
  const people = new Map<string, Person>();
  for (const row of rows) {
    const name = row.name.trim();
    const person = people.get(name) ?? { name, offers: [] };
    const alreadyListed = person.offers.some(
      (offer) =>
        offer.country === row.country &&
        offer.university === row.university &&
        offer.program === row.program,
    );
    if (!alreadyListed) person.offers.push(row);
    people.set(name, person);
  }
  return Array.from(people.values());
}

function countryFromLocation(countries: string[]) {
  const hash = decodeURIComponent(window.location.hash.replace(/^#/, "")).trim();
  const requested = (
    hash ||
    new URLSearchParams(window.location.search).get("country") ||
    ""
  )
    .trim()
    .toLowerCase();
  if (!requested || requested === "all") return "All countries";
  return (
    countries.find((country) => country.toLowerCase() === requested) ??
    "All countries"
  );
}

export default function StudentStoriesPage() {
  // ─── Page State ───

  const [students, setStudents] = useState<Student[]>([]);
  const [country, setCountry] = useState("All countries");
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLElement>(null);
  const showPage = (next: number) => {
    setPage(next);
    listRef.current?.scrollIntoView({ block: "start" });
  };

  // ─── Student Data ───

  useEffect(() => {
    fetch("/Data/students.json")
      .then((response) => response.json() as Promise<Student[]>)
      .then((data) => {
        setStudents(data);
        setCountry(countryFromLocation(data.map((student) => student.country)));
      })
      .catch(() => setStudents([]));
  }, []);

  useEffect(() => {
    const syncFromLocation = () => {
      setCountry((current) => {
        const countries = students.map((student) => student.country);
        const next = countryFromLocation(countries);
        return next === current ? current : next;
      });
      setPage(1);
    };
    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener(popStateEvent, syncFromLocation);
    return () => {
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener(popStateEvent, syncFromLocation);
    };
  }, [students]);

  // ─── Filtering and Pagination ───

  const availableCountries = useMemo(
    () => [
      "All countries",
      ...Array.from(new Set(students.map((student) => student.country))).sort(),
    ],
    [students],
  );
  const people = useMemo(() => {
    const rows =
      country === "All countries"
        ? students
        : students.filter((student) => student.country === country);
    return groupByName(rows);
  }, [country, students]);
  const visible = people.slice((page - 1) * pageSize, page * pageSize);
  const pageCount = Math.max(1, Math.ceil(people.length / pageSize));
  const setFilter = (value: string) => {
    setCountry(value);
    setPage(1);
    const nextHash = value === "All countries" ? "" : `#${encodeURIComponent(value)}`;
    const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextUrl) {
      window.history.pushState(null, "", nextUrl);
    }
  };

  // ─── Page UI ───

  return (
    <main className="stories-page">
      <Navigation />
      <section className="stories-list" ref={listRef}>
        <div className="shell">
          <div className="stories-country-filter" role="group" aria-label="Filter by country">
            {availableCountries.map((item) => (
              <button
                className={country === item ? "active" : ""}
                key={item}
                type="button"
                onClick={() => setFilter(item)}
              >
                {item === "All countries" ? "All" : item}
              </button>
            ))}
          </div>
          <div className="stories-toolbar">
            <h1 className="stories-title">
              Student stories from{" "}
              <strong>{country === "All countries" ? "every direction" : country}</strong>
            </h1>
          </div>
          <div className="stories-grid">
            {visible.map((person) => (
              <article className="story-card story-person" key={person.name}>
                <h2>{person.name}</h2>
                <ul className="story-offers">
                  {person.offers.map((offer) => (
                    <li
                      className="story-offer"
                      key={`${offer.country}-${offer.university}-${offer.program}`}
                    >
                      <span className="story-offer-university">{offer.university}</span>
                      {offer.program ? <span className="story-offer-program">{offer.program}</span> : null}
                      <span className="story-offer-country">{offer.country}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="stories-pagination" aria-label="Story pages">
            <button
              className="stories-page-move"
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => showPage(Math.max(1, page - 1))}
            >
              Previous
            </button>
            <div className="stories-page-numbers" key={page}>
              {page > 1 && <span className="stories-page-dots">…</span>}
              {page > 1 && (
                <button
                  className="stories-page-side"
                  onClick={() => showPage(page - 1)}
                >
                  {page - 1}
                </button>
              )}
              <button
                aria-current="page"
                className="stories-page-current active"
                type="button"
              >
                {page}
              </button>
              {page < pageCount && (
                <button
                  className="stories-page-next"
                  onClick={() => showPage(page + 1)}
                >
                  {page + 1}
                </button>
              )}
              {page < pageCount && <span className="stories-page-dots">…</span>}
            </div>
            <button
              className="stories-page-move"
              aria-label="Next page"
              disabled={page === pageCount}
              onClick={() => showPage(Math.min(pageCount, page + 1))}
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
