import Image from "next/image";
import Link from "@/app/lib/page-link";
import { ArrowRight } from "lucide-react";
import type { CountryProfile } from "../countries-content";
import { Navigation } from "../components/navigation";
import { Footer } from "../components/footer";
import { SectionJumpNav } from "../components/section-jump-nav";
import { CountryCounselling } from "./country-counselling";
import "./country-landing-layout.css"; // rules only this component uses, split out of globals.css

// Source copy was imported without spaces after some punctuation ("culture:Diverse", "life.This").
function tidyCopy(text: string) {
  return text
    .replace(/\*{1,3}/g, "")
    .replace(/\s*[—]\s*/g, ", ")
    .replace(/The following occupations are in demand in Australia/gi, "In-demand occupations")
    .replace(/These sectors are popular among international students in Australia/gi, "Popular sectors")
    .replace(/Australia requires the following documents for student visa applications/gi, "Student visa documents")
    .replace(/([a-z\)])([.!?])([A-Z][a-z])/g, "$1$2 $3")
    .replace(/([A-Za-z\)])(:)([A-Z][a-z])/g, "$1$2 $3")
    .replace(/[ \t]{2,}/g, (match) => (match.includes("\t") ? match : " "));
}

function shortenHeading(value: string) {
  const clean = value.replace(/:$/, "");
  const replacements: Array<[RegExp, string]> = [
    [/^The following occupations are in demand in Australia$/i, "In-demand occupations"],
    [/^These sectors are popular among international students in Australia$/i, "Popular sectors"],
    [/^Australia requires the following documents for student visa applications$/i, "Student visa documents"],
    [/^List of Documents Required for an Education Loan in Australia$/i, "Education loan documents"],
    [/^Expenses Covered under the Loan Include$/i, "Loan-covered expenses"],
  ];
  return replacements.find(([pattern]) => pattern.test(clean))?.[1] ?? clean;
}

function looksLikeHeading(line: string) {
  const words = line.replace(/[:!?]$/, "").split(/\s+/).filter(Boolean);
  const capitalisedWords = words.filter((word) => /^[A-Z][a-z]/.test(word)).length;
  const sentenceStarter = /^(Here|In|The|There|Students|Please|Every|Some|This|These|It|They)\b/.test(line);
  return words.length <= 12 && capitalisedWords >= 2 && !sentenceStarter;
}

function getBlockHeading(block: string) {
  const firstLine = block.split("\n").map((line) => line.trim()).find(Boolean) ?? "";
  if (/\t|=/.test(firstLine) || /^[-•]\s/.test(firstLine)) return "";
  return firstLine.length < 90 && !/[.!?]$/.test(firstLine) && looksLikeHeading(firstLine) ? firstLine.replace(/:$/, "") : "";
}

function groupScholarshipList(blocks: string[]) {
  const grouped: string[] = [];
  let collecting = false;
  for (const block of blocks) {
    const firstLine = block.split("\n").map((line) => line.trim()).find(Boolean) ?? "";
    if (grouped.length > 0 && /Job Prospects in Australia/i.test(grouped[grouped.length - 1])) {
      grouped[grouped.length - 1] = `${grouped[grouped.length - 1]}\n\n${block}`;
      continue;
    }
    if (grouped.length > 0 && /Part[- ]Time Work Options for Student in Australia/i.test(grouped[grouped.length - 1]) && !/^Job Prospects in Australia/i.test(firstLine)) {
      grouped[grouped.length - 1] = `${grouped[grouped.length - 1]}\n\n${block}`;
      continue;
    }
    if (/^Following is a list of the top Australian cities/i.test(firstLine) && grouped.length > 0) {
      grouped[grouped.length - 1] = `${grouped[grouped.length - 1]}\n\n${block}`;
      continue;
    }
    if (grouped.length > 0 && /Student Visa Requirements for Australia/i.test(grouped[grouped.length - 1]) && /^Australia requires the following documents/i.test(firstLine)) {
      grouped[grouped.length - 1] = `${grouped[grouped.length - 1]}\n\n${block}`;
      continue;
    }
    if (/^-?\s*Post[- ]Study Work Permit in Australia:?$/i.test(firstLine) && grouped.length > 0) {
      grouped[grouped.length - 1] = `${grouped[grouped.length - 1]}\n\n${block}`;
      continue;
    }
    if (grouped.length > 0 && /Australia Student Visa/i.test(grouped[grouped.length - 1]) && /^Subclass (500|485) Visas?:?/i.test(firstLine)) {
      grouped[grouped.length - 1] = `${grouped[grouped.length - 1]}\n\n${block}`;
      continue;
    }
    if (/^Postgraduate Admission Requirements:?$/i.test(firstLine) && grouped.length > 0) {
      grouped[grouped.length - 1] = `${grouped[grouped.length - 1]}\n\n${block}`;
      continue;
    }
    if (/^Top 10 Scholarships in /i.test(firstLine)) collecting = true;
    if (collecting && grouped.length > 0 && block.trim().split("\n").length === 1 && looksLikeHeading(firstLine)) {
      grouped[grouped.length - 1] = `${grouped[grouped.length - 1]}\n\n${block}`;
      continue;
    }
    if (collecting && grouped.length > 0 && firstLine.toLowerCase().startsWith("education loan")) collecting = false;
    grouped.push(block);
  }
  return grouped;
}

function groupWhyStudyFactors(blocks: string[]) {
  const grouped: string[] = [];
  let collecting = false;
  for (const block of blocks) {
    const firstLine = block.split("\n").map((line) => line.trim()).find(Boolean) ?? "";
    if (/^Besides this, there are also the following factors/i.test(firstLine)) collecting = true;
    if (collecting && grouped.length > 0 && /^\d+[.)]\s+/.test(firstLine)) {
      grouped[grouped.length - 1] = `${grouped[grouped.length - 1]}\n\n${block}`;
      continue;
    }
    if (collecting && /Study in Australia Highlights/i.test(firstLine)) collecting = false;
    grouped.push(block);
  }
  return grouped;
}

function groupContextBlocks(blocks: string[]) {
  const grouped: string[] = [];
  for (const block of blocks) {
    const firstLine = block.split("\n").map((line) => line.trim()).find(Boolean) ?? "";
    if (/^Education in .* Highlights$/i.test(firstLine) && grouped.length > 0) {
      grouped[grouped.length - 1] = `${grouped[grouped.length - 1]}\n\n${block}`;
      continue;
    }
    const startsTopic = /^\d+[.)]\s+/.test(firstLine)
      || /:$/.test(firstLine)
      || /^(Why study|Study in|Education|Cost of living|Australia Student Visa|Student Visa Requirements|Admission Requirements|Top\b|Part[- ]Time|Post[- ]Study|Job Prospects|Popular Job|Frequently Asked|FAQs?)/i.test(firstLine);
    if (startsTopic || grouped.length === 0) grouped.push(block);
    else grouped[grouped.length - 1] = `${grouped[grouped.length - 1]}\n\n${block}`;
  }
  return grouped;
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
  const notes: string[] = [];
  const lines = block.split("\n").map((line) => {
    const trimmed = line.trim();
    const isNote = /^\*{1,3}/.test(trimmed);
    if (isNote) notes.push(tidyCopy(trimmed));
    return isNote ? "" : tidyCopy(trimmed);
  }).filter(Boolean);
  const admissionTitleIndex = lines.findIndex((line) => /^Typically, the following documents/i.test(line));
  const undergraduateIndex = lines.findIndex((line) => /^Undergraduate Admission Requirements:?$/i.test(line));
  const postgraduateIndex = lines.findIndex((line) => /^Postgraduate Admission Requirements:?$/i.test(line));
  if (admissionTitleIndex >= 0 && undergraduateIndex > admissionTitleIndex && postgraduateIndex > undergraduateIndex) {
    const documents = lines.slice(admissionTitleIndex + 1, undergraduateIndex).filter((line) => !/^Admission Requirements to Study/i.test(line));
    const undergraduateText = lines.slice(undergraduateIndex + 1, postgraduateIndex).join(" ");
    const postgraduateText = lines.slice(postgraduateIndex + 1).join(" ");
    const postgraduateDocuments = [
      "Academic transcripts and degree certificate",
      "English language proficiency test results",
      "Statement of purpose or personal statement",
      "Curriculum vitae or resume",
      "Letters of recommendation",
      "Portfolio or work samples, where required",
      "Course-specific test scores, where required",
    ];
    return <section className="country-detail-section" data-tone={sectionIndex % 4} id={sectionId} aria-labelledby={`${sectionId}-title`}>
      <h2 id={`${sectionId}-title`}>Typically, the following documents must be submitted by both groups of students</h2>
      <h3>Undergraduate Admission Requirements</h3>
      <ul>{documents.map((item) => <li key={item}>{renderRichText(item)}</li>)}</ul>
      {undergraduateText ? <p>{renderRichText(undergraduateText)}</p> : null}
      <h3>Postgraduate Admission Requirements</h3>
      <ul>{postgraduateDocuments.map((item) => <li key={item}>{item}</li>)}</ul>
      {postgraduateText ? <p>{renderRichText(postgraduateText)}</p> : null}
    </section>;
  }
  const factorIndexes = [1, 2, 3, 4, 5].map((number) => lines.findIndex((line) => new RegExp(`^${number}[.)]\\s+`).test(line)));
  if (factorIndexes.every((index) => index >= 0)) {
    return <section className="country-detail-section" data-tone={sectionIndex % 4} id={sectionId} aria-labelledby={`${sectionId}-title`}>
      <h2 id={`${sectionId}-title`}>Besides this, there are also the following factors at play</h2>
      {factorIndexes.map((start, index) => {
        const end = factorIndexes[index + 1] ?? lines.length;
        const title = lines[start].replace(/^\d+[.)]\s+/, "").replace(/:$/, "");
        const copy = lines.slice(start + 1, end).join(" ");
        return <div key={title}><h3>{`${index + 1}. ${title}`}</h3>{copy ? <p>{renderRichText(copy)}</p> : null}</div>;
      })}
    </section>;
  }
  const visa500Index = lines.findIndex((line) => /^Subclass 500 Visas?:?/i.test(line));
  const visa485Index = lines.findIndex((line) => /^Subclass 485 Visas?:?/i.test(line));
  if (visa500Index > 0 && visa485Index > visa500Index) {
    return <section className="country-detail-section" data-tone={sectionIndex % 4} id={sectionId} aria-labelledby={`${sectionId}-title`}>
      <h2 id={`${sectionId}-title`}>Australia Student Visa</h2>
      {lines.slice(1, visa500Index).map((copy) => <p key={copy}>{renderRichText(copy)}</p>)}
      <h3>Subclass 500 Visas</h3>
      {lines.slice(visa500Index + 1, visa485Index).map((copy) => <p key={copy}>{renderRichText(copy)}</p>)}
      <h3>Subclass 485 Visas</h3>
      {lines.slice(visa485Index + 1).map((copy) => <p key={copy}>{renderRichText(copy)}</p>)}
    </section>;
  }
  const loanIndex = lines.findIndex((line) => /^Eligibility requirements for applying for an education loan/i.test(line));
  const loanDocsIndex = lines.findIndex((line) => /^List of Documents Required for an Education Loan/i.test(line));
  const loanExpensesIndex = lines.findIndex((line) => /^Expenses Covered under the Loan/i.test(line));
  const loanRepaymentIndex = lines.findIndex((line) => /^Loan Repayment:?$/i.test(line));
  if (loanIndex >= 0 && loanDocsIndex > loanIndex && loanExpensesIndex > loanDocsIndex && loanRepaymentIndex > loanExpensesIndex) {
    const eligibility = lines.slice(loanIndex + 1, loanDocsIndex);
    const documents = lines.slice(loanDocsIndex + 1, loanExpensesIndex).filter((line) => !/^Nationalized banks|^Prior to the bank/i.test(line));
    const expenses = lines.slice(loanExpensesIndex + 1, loanRepaymentIndex).filter((line) => !/^The loan granted/i.test(line));
    return <section className="country-detail-section" data-tone={sectionIndex % 4} id={sectionId} aria-labelledby={`${sectionId}-title`}>
      <h2 id={`${sectionId}-title`}>Education Loan to Study in Australia</h2>
      <h3>Eligibility requirements</h3><ul>{eligibility.map((item) => <li key={item}>{renderRichText(item)}</li>)}</ul>
      <h3>List of documents required</h3><ul>{documents.map((item) => <li key={item}>{renderRichText(item)}</li>)}</ul>
      <h3>Expenses covered under the loan</h3><ul>{expenses.map((item) => <li key={item}>{renderRichText(item)}</li>)}</ul>
      <h3>Loan repayment</h3><p>{renderRichText(lines.slice(loanRepaymentIndex + 1).join(" "))}</p>
    </section>;
  }
  const occupationIndex = lines.findIndex((line) => line === "Tuition teachers");
  const postStudyIndex = lines.findIndex((line) => /^-?\s*Post[- ]Study Work Permit in Australia:?$/i.test(line));
  const eligibilityIndex = lines.findIndex((line) => /^There are specific rules or eligibility requirements/i.test(line));
  if (occupationIndex >= 0 && postStudyIndex > occupationIndex && eligibilityIndex > postStudyIndex) {
    const occupations = lines.slice(occupationIndex, postStudyIndex);
    const visaText = "International graduates of Australian universities may be eligible to apply for the Temporary Graduate visa (subclass 485). Depending on the stream, this visa can allow graduates to live and work in Australia temporarily for two to four years.";
    const eligibility = lines.slice(eligibilityIndex + 1).filter((line) => !/^The Temporary Graduate/i.test(line));
    const finalVisaText = "The Temporary Graduate visa (subclass 485) costs AUD 1,730. Students may be able to include family members, but each family member requires a separate application.";
    return <section className="country-detail-section" data-tone={sectionIndex % 4} id={sectionId} aria-labelledby={`${sectionId}-title`}>
      <h2 id={`${sectionId}-title`}>Part-Time Work Options for Student in Australia</h2>
      <p>In Australia, international students can work up to 20 hours per week, or 40 hours per fortnight. The 40-hour fortnightly limit was introduced after pandemic restrictions were lifted and the borders reopened.</p>
      <p>The average hourly wage for part-time work ranges from AUD 25 to AUD 33. Common roles include:</p>
      <ul>{occupations.map((item) => <li key={item}>{renderRichText(item)}</li>)}</ul>
      <h3>Post-Study Work Permit in Australia</h3>
      <p>{renderRichText(visaText)}</p>
      <h3>Eligibility requirements</h3><ul>{eligibility.map((item) => <li key={item}>{renderRichText(item)}</li>)}</ul>
      <p>{renderRichText(finalVisaText)}</p>
    </section>;
  }
  const heading = lines.length > 1 && !/^The average hourly wage/i.test(lines[0]) && (/^Besides this,/i.test(lines[0]) || /^Typically, the following documents/i.test(lines[0]) || /:$/.test(lines[0]) || (lines[0].length < 90 && !/[.!?]$/.test(lines[0]))) ? shortenHeading(lines.shift() ?? "") : null;
  const listItems: string[] = [];
  const paragraphs: string[] = [];
  const subheadings: string[] = [];
  const features: Array<[string, string]> = [];
  const facts: Array<[string, string]> = [];
  for (const line of lines) {
    if (/^3\.\s*What are the highest-paid professions in Australia\?/i.test(line)) continue;
    if (/^[-•]\s/.test(line) && !/^[-•]\s*(Post[- ]Study Work Permit|Popular Job Sectors)/i.test(line)) listItems.push(line.replace(/^[-•]\s*/, ""));
    else if (/^(Tuition teachers|Retail salespersons|Administrative or hospitality staff|Clerical jobs|Applicants must|Additionally, the applicant must|Teachers|Architects and designers|Civil engineers or construction experts|Miners|Healthcare professionals|Financial experts|Nurses|Construction|Education|Engineering|Healthcare|Food Processing|Mining & Energy|Science & Technology)$/i.test(line)) listItems.push(line);
    else if (/^-?\s*(Post[- ]Study Work Permit in Australia|Popular Job Sectors in Australia|Subclass (500|485) Visas?):?$/i.test(line)) subheadings.push(line.replace(/^-?\s*/, "").replace(/:$/, ""));
    else if (/^\d+[.)]\s+.+:$|^Education in .* Highlights$|^(Undergraduate|Postgraduate) Admission Requirements:?$|^(Eligibility requirements|List of Documents Required|Expenses Covered|Loan Repayment)/i.test(line)) subheadings.push(shortenHeading(line));
    else if (looksLikeHeading(line) && line.length < 60) listItems.push(line);
    else if (/\t/.test(line) || (/^[^\d=][^=]{1,60}=\s*\S/.test(line))) {
      const separator = line.includes("\t") ? "\t" : "=";
      const [label, ...value] = line.split(separator);
      facts.push([label.trim(), value.join(separator).trim()]);
    }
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
    {subheadings.map((subheading) => <h3 key={subheading}>{subheading}</h3>)}
    {isUniversityList ? <div className="country-university-grid">{universityItems.map((university, index) => { const [title, ...rest] = university.split(":"); const slug = countryPaths[title.trim()]; return <article key={university}><span>{String(index + 1).padStart(2, "0")}</span><strong>{slug ? <Link href={`/countries/${slug}`}>{title.trim()}</Link> : title.trim()}</strong>{rest.length ? <p>{rest.join(":").trim()}</p> : null}</article>; })}</div> : null}
    {!isUniversityList && facts.length > 0 ? <dl className="country-facts">{facts.map(([label, value]) => <div key={`${label}-${value}`}><dt>{label}</dt><dd>{renderRichText(value)}</dd></div>)}</dl> : null}
    {!isUniversityList && features.length > 1 ? <div className="country-feature-grid">{features.map(([title, description]) => <article key={`${title}-${description}`}><h3>{countryPaths[title] ? <Link href={`/countries/${countryPaths[title]}`}>{title}</Link> : title}</h3><p>{renderRichText(description)}</p></article>)}</div> : null}
    {!isUniversityList && features.length === 1 ? <p><strong>{features[0][0]}:</strong> {renderRichText(features[0][1])}</p> : null}
    {!isUniversityList && paragraphs.map((paragraph) => <p key={paragraph}>{renderRichText(paragraph)}</p>)}
    {listItems.length > 0 ? <ul>{listItems.map((item) => <li key={item}>{item}</li>)}</ul> : null}
    {notes.length > 0 ? <aside className="country-content-notes">{notes.map((note) => <p key={note}>{renderRichText(note)}</p>)}</aside> : null}
  </section>;
}

export function CountryLandingLayout({ content }: { content: CountryProfile }) {
  const slug = content.slug ?? content.name.toLowerCase().replace(/\s+/g, "-");
  // Keep the source's paragraph groups as the page's content sections. This
  // preserves context; line breaks inside a paragraph must never become tabs.
  const blocks = groupWhyStudyFactors(groupContextBlocks(content.rawContent.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean)));
  const intro = tidyCopy(blocks.slice(0, 2).join(" "));
  const sections = groupScholarshipList(blocks.slice(2));
  const studentCountry = content.name.toUpperCase() === "NETHERLANDS" ? "Netherland" : content.name.toUpperCase() === "UNITED KINGDOM" ? "UK" : content.name.replace(/\b\w/g, (letter) => letter.toUpperCase());
  const artworkSlug = slug === "netherland" ? "netherlands" : slug === "europe" ? "france" : slug;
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
  const heroArtwork = `/countries/hero/${artworkSlug}.avif`;
  const universitySection = sectionItems.find(({ heading }) => /universit/i.test(heading));
  const renderSection = (index: number) => {
    const section = sections[index];
    return <div className="country-detail-section-wrap" key={`${section.slice(0, 24)}-${index}`}>
      {renderCountryBlock(section, index, sectionItems[index].id)}
      {(index + 1) % 3 === 0 ? <Link className="country-inline-cta" href="#country-counselling">Talk through your {content.name} options <ArrowRight size={16} /></Link> : null}
    </div>;
  };
  const renderedSections = sections.map((section, index) => {
    const heading = sectionItems[index].heading.toLowerCase();
    const nextHeading = sectionItems[index + 1]?.heading.toLowerCase() ?? "";
    if (heading.includes("subclass 500") && nextHeading.includes("subclass 485")) {
      return <div className="country-related-pair" key={`related-${index}`}>{renderSection(index)}{renderSection(index + 1)}</div>;
    }
    if (heading.includes("subclass 485") && sectionItems[index - 1]?.heading.toLowerCase().includes("subclass 500")) return null;
    return renderSection(index);
  });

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
      {renderedSections}
    </article></div></section>
    <CountryCounselling country={content.name} />
    <Footer />
  </main>;
}
