import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CountryProfile } from "../countries-content";
import { Navigation } from "../components/navigation";
import { Footer } from "../components/footer";
import { SectionJumpNav } from "../components/section-jump-nav";
import { CountryCounselling } from "./country-counselling";

// Source copy was imported without spaces after some punctuation ("culture:Diverse", "life.This").
function tidyCopy(text: string) {
  return text
    .replace(/([a-z\)])([.!?])([A-Z][a-z])/g, "$1$2 $3")
    .replace(/([A-Za-z\)])(:)([A-Z][a-z])/g, "$1$2 $3")
    .replace(/[ \t]{2,}/g, (match) => (match.includes("\t") ? match : " "));
}

function getBlockHeading(block: string) {
  const firstLine = block.split("\n").map((line) => line.trim()).find(Boolean) ?? "";
  return firstLine.length < 90 && !/[.!?]$/.test(firstLine) ? firstLine.replace(/:$/, "") : "";
}

function toSectionId(value: string, index: number) {
  const id = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${id || "country-section"}-${index + 1}`;
}

function shortenForHero(value: string) {
  if (value.length <= 320) return value;
  const excerpt = value.slice(0, 320);
  const sentenceEnd = Math.max(excerpt.lastIndexOf("."), excerpt.lastIndexOf("!"), excerpt.lastIndexOf("?"));
  return `${excerpt.slice(0, sentenceEnd > 180 ? sentenceEnd + 1 : 300).trim()}…`;
}

function renderRichText(value: string) {
  return value.split(/(https?:\/\/\S+)/g).map((part, index) => /^https?:\/\//.test(part)
    ? <a key={`${part}-${index}`} href={part} target="_blank" rel="noreferrer">{part}</a>
    : part);
}

const countryPaths: Record<string, string> = { Germany: "germany", France: "france", Netherlands: "netherlands", Ireland: "ireland", Italy: "italy", Spain: "spain", Sweden: "sweden", Denmark: "denmark", Switzerland: "switzerland", Luxembourg: "luxembourg" };

function renderCountryBlock(block: string, sectionIndex: number, sectionId: string) {
  const lines = block.split("\n").map((line) => tidyCopy(line.trim())).filter(Boolean);
  const heading = lines.length > 1 && (/:$/.test(lines[0]) || (lines[0].length < 90 && !/[.!?]$/.test(lines[0]))) ? lines.shift()?.replace(/:$/, "") : null;
  const listItems: string[] = [];
  const paragraphs: string[] = [];
  const features: Array<[string, string]> = [];
  const facts: Array<[string, string]> = [];
  for (const line of lines) {
    if (/^[-•]\s/.test(line)) listItems.push(line.replace(/^[-•]\s*/, ""));
    else if (/\t/.test(line)) { const [label, ...value] = line.split("\t"); facts.push([label.trim(), value.join(" ").trim()]); }
    else if (/^[^:]{3,54}:\s+/.test(line)) { const [label, ...value] = line.split(":"); features.push([label.trim(), value.join(":").trim()]); }
    else paragraphs.push(line);
  }
  const isUniversityList = heading?.toLowerCase().includes("list of top") || heading?.toLowerCase().includes("top universities") || heading?.toLowerCase().includes("study destinations");
  const universityItems = [...paragraphs, ...features.map(([title, description]) => `${title}: ${description}`)];
  const isFaq = heading?.toLowerCase().includes("frequently asked") || heading?.toLowerCase() === "faqs";
  if (isFaq) {
    const faqItems = lines.reduce<Array<[string, string]>>((items, line, index) => {
      if (index % 2 === 0 && lines[index + 1]) items.push([line, lines[index + 1]]);
      return items;
    }, []);
    return <section className="country-detail-section" data-tone={sectionIndex % 4} id={sectionId} aria-labelledby={`${sectionId}-title`}>
      <h2 id={`${sectionId}-title`}>{heading}</h2>
      <div className="country-faq-list">{faqItems.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{renderRichText(answer)}</p></details>)}</div>
    </section>;
  }
  return <section className="country-detail-section" data-tone={sectionIndex % 4} id={sectionId} aria-labelledby={heading ? `${sectionId}-title` : undefined}>
    {heading ? <h2 id={`${sectionId}-title`}>{heading}</h2> : null}
    {isUniversityList ? <div className="country-university-grid">{universityItems.map((university, index) => { const [title, ...rest] = university.split(":"); const slug = countryPaths[title.trim()]; return <article key={university}><span>{String(index + 1).padStart(2, "0")}</span><strong>{slug ? <Link href={`/countries/${slug}`}>{title.trim()}</Link> : title.trim()}</strong>{rest.length ? <p>{rest.join(":").trim()}</p> : null}</article>; })}</div> : null}
    {!isUniversityList && facts.length > 0 ? <dl className="country-facts">{facts.map(([label, value]) => <div key={`${label}-${value}`}><dt>{label}</dt><dd>{renderRichText(value)}</dd></div>)}</dl> : null}
    {!isUniversityList && features.length > 1 ? <div className="country-feature-grid">{features.map(([title, description]) => <article key={`${title}-${description}`}><h3>{countryPaths[title] ? <Link href={`/countries/${countryPaths[title]}`}>{title}</Link> : title}</h3><p>{renderRichText(description)}</p></article>)}</div> : null}
    {!isUniversityList && features.length === 1 ? <p><strong>{features[0][0]}:</strong> {renderRichText(features[0][1])}</p> : null}
    {!isUniversityList && paragraphs.map((paragraph) => <p key={paragraph}>{renderRichText(paragraph)}</p>)}
    {listItems.length > 0 ? <ul>{listItems.map((item) => <li key={item}>{item}</li>)}</ul> : null}
  </section>;
}

export function CountryLandingLayout({ content }: { content: CountryProfile }) {
  const slug = content.slug ?? content.name.toLowerCase().replace(/\s+/g, "-");
  const blocks = content.rawContent.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  const intro = tidyCopy(blocks.slice(0, 2).join(" "));
  const sections = blocks.slice(2);
  const studentCountry = content.name.toUpperCase() === "NETHERLANDS" ? "Netherland" : content.name.toUpperCase() === "UNITED KINGDOM" ? "UK" : content.name.replace(/\b\w/g, (letter) => letter.toUpperCase());
  const premiumArtwork = new Set(["canada", "dubai", "france", "hong-kong", "ireland", "italy", "netherlands", "new-zealand", "singapore", "spain", "sweden", "switzerland", "uk"]);
  const artworkSlug = slug === "netherland" ? "netherlands" : slug;
  const countryArtwork = premiumArtwork.has(artworkSlug)
    ? `/monuments-premium/monument-${artworkSlug}.png`
    : artworkSlug === "australia" || artworkSlug === "germany" || artworkSlug === "usa"
      ? `/monument-${artworkSlug}.webp`
      : `/monuments/monument-${artworkSlug}.svg`;
  const countryName = content.name.replace(/^UNITED KINGDOM$/i, "United Kingdom").toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
  const sectionItems = sections.map((section, index) => {
    const heading = getBlockHeading(section) || `Explore ${countryName}`;
    return { heading, id: toSectionId(heading, index) };
  });
  const navItems = sectionItems
    .filter(({ heading }, index) => getBlockHeading(sections[index]) && heading.length <= 42 && !/^(here|below|in |valid |\d+\.)/i.test(heading))
    .slice(0, 11)
    .map(({ heading, id }) => [heading, id] as const);
  const heroTitle = content.hero?.title ?? `Why study in ${countryName}?`;
  const heroDescription = content.hero?.description ?? shortenForHero(intro);
  const heroArtwork = content.hero?.artwork && !["/monuments-premium/monument-denmark.png", "/monuments-premium/monument-luxembourg.png"].includes(content.hero.artwork)
    ? content.hero.artwork
    : countryArtwork;
  const universitySection = sectionItems.find(({ heading }) => /universit/i.test(heading));

  return <main className="country-detail-page">
    <Navigation counsellingHref="#country-counselling" />
    {navItems.length ? <SectionJumpNav activeSection={navItems[0][1]} ariaLabel={`${countryName} study guide sections`} items={navItems} /> : null}
    <section className="country-detail-hero"><div className="shell country-detail-hero-inner">
      <div className="country-detail-hero-art" aria-hidden="true"><Image src={heroArtwork} alt="" fill priority sizes="(max-width: 760px) 88vw, 46vw" /></div>
      <div className="country-detail-hero-shade" />
      <div className="country-detail-hero-copy">
        <h1>{heroTitle}</h1>
        <p>{heroDescription}</p>
        <div className="country-detail-actions">
          <Link className="button button-primary" href={universitySection ? `#${universitySection.id}` : "#country-counselling"}>Explore Universities in {countryName} <ArrowRight size={17} /></Link>
          <Link className="country-detail-story-link" href={`/student-stories?country=${encodeURIComponent(studentCountry)}`}>View student stories <ArrowRight size={16} /></Link>
        </div>
      </div>
    </div></section>
    <section className="country-detail-stats" aria-label={`${content.name} study planning highlights`}><div className="shell country-detail-stats-grid">
      <div><strong>01</strong><span>Course fit</span></div><div><strong>02</strong><span>University shortlist</span></div><div><strong>03</strong><span>Costs and funding</span></div><div><strong>04</strong><span>Visa and next steps</span></div>
    </div></section>
    <section className="country-detail-content"><div className="shell country-detail-layout"><article className="country-detail-copy">
      {sections.map((section, index) => <div className="country-detail-section-wrap" key={`${section.slice(0, 24)}-${index}`}>{renderCountryBlock(section, index, sectionItems[index].id)}{(index + 1) % 3 === 0 ? <Link className="country-inline-cta" href="#country-counselling">Talk through your {content.name} options <ArrowRight size={16} /></Link> : null}</div>)}
    </article></div></section>
    <CountryCounselling country={content.name} />
    <Footer />
  </main>;
}
