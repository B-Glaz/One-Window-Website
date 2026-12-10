"use client";

// Every /countries/<slug> page built from a country guide (content/countries/<slug>.mdoc).
// Same design language as the USA and UK pages: jump bar, image lead, titled sections,
// dropdowns, fact tables, buttons to the enquiry form and a closing consultation band.
import { AmbientBackdrop } from "../components/ambient-backdrop";
import Markdoc from "@markdoc/markdoc";
import Link from "@/app/lib/page-link";
import * as React from "react";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Footer } from "../components/footer";
import { Navigation } from "../components/navigation";
import { SectionJumpNav } from "../components/section-jump-nav";
import { ZohoContactForm } from "../components/zoho-contact-form";
import { allCountryLinks, countryLinks } from "../navigation/config";
import { CountryUniversities } from "../components/universities/country-universities";
import { findUniversity, getUniversitiesIn } from "../lib/content/universities";
import { JsonLd, breadcrumbs, faqPage } from "../lib/structured-data";
import type { CountryGuide, Fact, GuideItem, GuideSection, Part, RichText } from "../lib/content/countries";
import landing from "../landingpage/country-landing.module.css";
import g from "./country-guide.module.css";

const phone = { display: "9154 89 89 44", href: "tel:+919154898944" };
const countryRoutes = new Set([...countryLinks, ...allCountryLinks].map(([, href]) => href));
const Rich = ({ value }: { value: RichText }) => <>{Markdoc.renderers.react(value.node, React)}</>;

const isFaq = (s: GuideSection) => /frequently asked|faq/i.test(s.title);
const isNextStep = (s: GuideSection) => /next step/i.test(s.title);
const isReferences = (s: GuideSection) => /references|resources|sources/i.test(s.title);
const isNumbered = (parts: Part[]) => parts.length > 1 && parts.every((p) => /^\d+[.)]\s/.test(p.title));
const stripNumber = (title: string) => title.replace(/^\d+[.)]\s*/, "");

/** Plain text of guide items, for search-result data (FAQ answers). */
const itemText = (items: GuideItem[]): string =>
  items
    .map((it) => {
      switch (it.kind) {
        case "text": case "emphasis": return it.content.text;
        case "list": return it.items.map((r) => r.text).join("; ");
        case "facts": case "cards": return it.items.map((f) => `${f.label}: ${f.value.text}`).join("; ");
        case "part": case "group": return `${it.title}. ${itemText(it.items)}`;
        case "table": return it.rows.map((r) => r.map((c) => c.text).join(", ")).join("; ");
        default: return "";
      }
    })
    .filter(Boolean)
    .join(" ")
    .trim();
const sentenceCase = (title: string) => (title === title.toUpperCase() ? title.charAt(0) + title.slice(1).toLowerCase() : title);

/** Short labels for the jump bar, like the USA page ("Cost", "Visa", "Careers"). */
const shortLabels: Array<[RegExp, string]> = [
  [/^why (study|choose)/i, "Why study here"],
  [/^types of/i, "Universities"],
  [/^universities to explore/i, "Top universities"],
  [/^explore .*destinations/i, "Destinations"],
  [/^popular/i, "Popular fields"],
  [/^eligibility/i, "Eligibility"],
  [/^application/i, "Applications"],
  [/^cost|^tuition|^living/i, "Cost"],
  [/^scholarship|^funding/i, "Scholarships"],
  [/visa|residence/i, "Visa"],
  [/^intake/i, "Intakes"],
  [/^student life|^life in/i, "Student life"],
  [/^career|^post.?study|work/i, "Careers"],
  [/frequently asked|^faq/i, "FAQs"],
];
const navLabel = (title: string) => shortLabels.find(([pattern]) => pattern.test(title))?.[1] ?? sentenceCase(title).replace(/\?$/, "");

/** Short, parallel items read best as chips; longer ones as a list. */
/** A university's small logo before its name, when the name is one of the universities on our map. */
function UniLogo({ name }: { name: string }) {
  const university = findUniversity(name);
  if (!university?.logo) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={g.uniLogo} src={university.logo} alt="" loading="lazy" decoding="async" />;
}

function ListBlock({ items }: { items: RichText[] }) {
  if (items.every((item) => item.text.length <= 48)) {
    return <div className={g.chips}>{items.map((item) => <span key={item.text}><UniLogo name={item.text} /><Rich value={item} /></span>)}</div>;
  }
  return (
    <ul className={g.list}>
      {items.map((item) => (
        <li key={item.text}>
          {findUniversity(item.text)?.logo ? <UniLogo name={item.text} /> : <CheckCircle2 size={17} aria-hidden="true" />}
          <span><Rich value={item} /></span>
        </li>
      ))}
    </ul>
  );
}

function FactTable({ items, label }: { items: Fact[]; label: string }) {
  return (
    <div className={`${landing.costTable} ${g.facts}`} role="table" aria-label={label}>
      {items.map((fact) => (
        <div role="row" key={fact.label}>
          <strong role="cell" className={g.factLabel}><UniLogo name={fact.label} />{fact.label}</strong>
          <p role="cell"><Rich value={fact.value} /></p>
        </div>
      ))}
    </div>
  );
}

function Items({ items, formTarget, context }: { items: GuideItem[]; formTarget: string; context: string }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    if (item.kind === "part" && !item.items.length) {
      // A heading with nothing under it introduces what follows (e.g. a numbered process).
      out.push(<h3 key={`sub-${i}`} className={g.subhead}>{item.title}</h3>);
      continue;
    }
    if (item.kind === "part") {
      // Consecutive parts sit together: numbered ones become steps, the rest a grid of cards.
      const run: Part[] = [];
      while (items[i]?.kind === "part" && (items[i] as Part).items.length) run.push(items[i++] as Part);
      i -= 1;
      out.push(<Parts key={`parts-${i}`} parts={run} formTarget={formTarget} context={context} />);
      continue;
    }
    out.push(<Item key={i} item={item} formTarget={formTarget} context={context} />);
  }
  return <>{out}</>;
}

function Parts({ parts, formTarget, context }: { parts: Part[]; formTarget: string; context: string }) {
  if (isNumbered(parts)) {
    return (
      <ol className={g.steps}>
        {parts.map((part, index) => (
          <li key={part.title}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{stripNumber(part.title)}</h3>
              <Items items={part.items} formTarget={formTarget} context={context} />
            </div>
          </li>
        ))}
      </ol>
    );
  }
  if (parts.length === 1) {
    // A single part reads as a sub-heading with its content, not a lone stretched card.
    const [part] = parts;
    return (
      <div className={g.single}>
        <h3 className={g.subhead}>{part.title}</h3>
        <Items items={part.items} formTarget={formTarget} context={`${context} · ${part.title}`} />
      </div>
    );
  }
  const compact = parts.every((part) => part.items.length <= 2 && part.items.every((it) => it.kind === "text"));
  return (
    <div className={compact ? g.cardGrid : g.partStack}>
      {parts.map((part) => (
        <article key={part.title} className={g.card}>
          <UniLogo name={part.title} />
          <h3>{part.title}</h3>
          <Items items={part.items} formTarget={formTarget} context={`${context} · ${part.title}`} />
        </article>
      ))}
    </div>
  );
}

function Item({ item, formTarget, context }: { item: GuideItem; formTarget: string; context: string }) {
  switch (item.kind) {
    case "text":
      return <p className={g.prose}><Rich value={item.content} /></p>;
    case "emphasis":
      return <p className={g.callout}><Rich value={item.content} /></p>;
    case "list":
      return <ListBlock items={item.items} />;
    case "facts":
      return <FactTable items={item.items} label={context} />;
    case "links":
      return (
        <div className={landing.sourceLinks}>
          {item.items.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<ArrowRight size={15} /></a>)}
        </div>
      );
    case "cards":
      return (
        <div className={g.destinations}>
          {item.items.map((card) => {
            const href = `/countries/${card.label.toLowerCase().replace(/\s+/g, "-")}`;
            const body = (
              <>
                <strong>{card.label}</strong>
                <span><Rich value={card.value} /></span>
              </>
            );
            // Only countries with a page get a link; the rest are information cards.
            return countryRoutes.has(href) ? (
              <Link key={card.label} href={href} className={g.destination}>
                {body}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : (
              <div key={card.label} className={`${g.destination} ${g.destinationStatic}`}>{body}</div>
            );
          })}
        </div>
      );
    case "table":
      return (
        <div className={g.tableWrap}>
          <table className={g.table}>
            <caption className={g.srOnly}>{context}</caption>
            <thead><tr>{item.head.map((cell, i) => <th key={i} scope="col">{cell}</th>)}</tr></thead>
            <tbody>
              {item.rows.map((row, r) => (
                <tr key={r}>{row.map((cell, c) => (c === 0 ? <th key={c} scope="row"><Rich value={cell} /></th> : <td key={c}><Rich value={cell} /></td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "cta":
      return <a className={landing.inlineCta} href={formTarget}>{item.label} <ArrowRight size={16} /></a>;
    case "group":
      return (
        <details className={landing.contentDropdown}>
          <summary>{item.title} <span aria-hidden="true" /></summary>
          <div className={g.groupBody}>
            <Items items={item.items} formTarget={formTarget} context={`${context} · ${item.title}`} />
          </div>
        </details>
      );
    default:
      return null;
  }
}

/** A section's opening paragraph becomes its standfirst under the title. */
function splitLead(items: GuideItem[]) {
  return items[0]?.kind === "text" ? { lead: items[0].content, rest: items.slice(1) } : { lead: null, rest: items };
}

export function CountryGuidePage({ guide }: { guide: CountryGuide }) {
  const formTarget = `#${guide.slug}-enquiry-form`;
  const body = guide.sections.filter((s) => !isNextStep(s) && !isReferences(s));
  const nextStep = guide.sections.find(isNextStep);
  const references = guide.sections.filter(isReferences);
  // Short labels, unless two sections would share one: then the second keeps its own title.
  const used = new Set<string>();
  const nav = body.map((s) => {
    const short = navLabel(s.title);
    const label = used.has(short) ? sentenceCase(s.title).replace(/\?$/, "").replace(new RegExp(`\\s+in (the )?${guide.name}$`, "i"), "") : short;
    used.add(label);
    return [label, s.id] as [string, string];
  });
  const [active, setActive] = useState(nav[0]?.[1] ?? "");
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-22% 0px -68%", threshold: 0 },
    );
    body.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    const onScroll = () => setShowBar(scrollY > innerHeight * 0.7);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, [body]);

  const ctaLabel = guide.heroCta || `Plan my ${guide.name} study journey`;
  // "Your next step": its first card's title becomes the band headline and the card's words follow it.
  const nextHeading = nextStep?.items.find((it): it is Part => it.kind === "part");
  const nextItems = (nextStep?.items ?? [])
    .flatMap((it) => (it === nextHeading ? it.items : [it]))
    .filter((it) => it.kind !== "cta" && it.kind !== "facts");

  return (
    <main className={`${landing.page} ${g.page} has-ambient`}>
      <JsonLd
        data={[
          breadcrumbs([`Study in ${guide.name}`, `/countries/${guide.slug}`]),
          faqPage(
            guide.sections.filter(isFaq).flatMap((s) =>
              s.items.filter((it): it is Part => it.kind === "part").map((q) => ({ question: stripNumber(q.title), answer: itemText(q.items) })),
            ),
          ),
        ].filter((x): x is NonNullable<typeof x> => x !== null)}
      />
      <AmbientBackdrop />
      <Navigation counsellingHref={formTarget} />
      <SectionJumpNav activeSection={active} ariaLabel={`${guide.name} study guide sections`} items={nav} />

      {/* LEAD: the country's headline over its artwork, with the first action. */}
      <section className={g.leadSection}>
        <div className={landing.container}>
          <div className={g.lead}>
            <div className={g.leadCopy}>
              <p className={g.kicker}>Study in {guide.name}</p>
              <h1>{guide.heroTitle}</h1>
              {guide.heroDescription ? <p>{guide.heroDescription}</p> : null}
              <div className={g.leadActions}>
                <a className={g.leadButton} href={formTarget}>{ctaLabel} <ArrowRight size={17} /></a>
                <a className={g.leadPhone} href={phone.href}><Phone size={16} /> Call {phone.display}</a>
              </div>
            </div>
            {guide.image ? (
              <div className={g.leadArt} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={guide.image} alt="" loading="lazy" />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {body.map((section, index) => {
        const { lead, rest } = splitLead(section.items);
        const tone = isFaq(section) ? "" : index % 2 === 1 ? landing.softSection : "";
        return (
          <section key={section.id} id={section.id} className={`${landing.section} ${tone}`} aria-labelledby={`${section.id}-title`}>
            <div className={`${landing.container} ${isFaq(section) ? landing.faqLayout : ""}`}>
              <div className={landing.sectionHeading}>
                <h2 id={`${section.id}-title`}>{sentenceCase(section.title)}</h2>
                {lead ? <div><Rich value={lead} /></div> : null}
              </div>
              {isFaq(section) ? (
                <div className={landing.faqs}>
                  {rest.filter((it): it is Part => it.kind === "part").map((q) => (
                    <details key={q.title}>
                      <summary>{stripNumber(q.title)}<span aria-hidden="true" /></summary>
                      <div className={g.answer}><Items items={q.items} formTarget={formTarget} context={q.title} /></div>
                    </details>
                  ))}
                </div>
              ) : (
                <div className={g.sectionBody}>
                  <Items items={rest} formTarget={formTarget} context={`${guide.name} · ${section.title}`} />
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* Universities our students were admitted to here (from the shared university list). */}
      {getUniversitiesIn(guide.slug).length ? (
        <section className={landing.section} aria-label={`Universities in ${guide.name}`}>
          <div className={landing.container}>
            <CountryUniversities country={guide.slug} countryName={guide.name} />
          </div>
        </section>
      ) : null}

      {references.map((section) => (
        <section key={section.id} className={`${landing.section} ${landing.softSection}`} aria-labelledby={`${section.id}-title`}>
          <div className={landing.container}>
            <div className={landing.sectionHeading}><h2 id={`${section.id}-title`}>Official and supporting sources</h2></div>
            <Items items={section.items} formTarget={formTarget} context={`${guide.name} sources`} />
          </div>
        </section>
      ))}

      {/* CONSULTATION: the guide's "Your next step" words beside the enquiry form. */}
      <section className={landing.consultation} id={`${guide.slug}-consultation`}>
        <div className={`${landing.container} ${landing.consultationGrid}`}>
          <div>
            <h2>{nextHeading?.title ?? `Plan your ${guide.name} study journey`}</h2>
            {nextItems.length ? (
              <div className={g.nextStepBody}>
                <Items items={nextItems} formTarget={formTarget} context="Next step" />
              </div>
            ) : null}
            <a className={landing.callCard} href={phone.href}><Phone size={20} /><span>Prefer to speak now?<strong>{phone.display}</strong></span></a>
          </div>
          <div className={landing.consultationForm} id={`${guide.slug}-enquiry-form`}>
            <h3>Tell us about your study plans</h3>
            <ZohoContactForm country={guide.name} />
          </div>
        </div>
      </section>

      <Footer />
      {showBar ? (
        <aside className={landing.mobileConversionBar} aria-label={`${guide.name} counselling actions`}>
          <a href={phone.href}><Phone size={17} /> Call</a>
          <a href={formTarget}>{ctaLabel} <ArrowRight size={16} /></a>
        </aside>
      ) : null}
    </main>
  );
}
