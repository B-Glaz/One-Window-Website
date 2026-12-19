import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd, breadcrumbs } from "@/app/lib/structured-data";
import type { Article, WithContext } from "schema-dts";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
} from "lucide-react";
import Image from "next/image";
import Link from "@/app/lib/page-link";
import { Footer } from "../../components/footer";
import { Navigation } from "../../components/navigation";
import { getAllArticles, getArticle, type BlogArticle } from "../../lib/content/blog";
import { RichTextView } from "../../components/rich-text";
import { RelatedArticles, relatedTo } from "./related-articles";
import { siteUrl } from "../../lib/site";
import "./blog-article.css"; // rules only this component uses, split out of globals.css

const sopGuideSlug =
  "how-to-write-an-sop-in-2026-why-generic-and-ai-written-statements-fail-2";

function sectionId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function articleSectionId(sections: BlogArticle["sections"], index: number) {
  const base = sectionId(sections[index].heading);
  return sections.filter((section) => sectionId(section.heading) === base).length > 1
    ? `${base}-${index + 1}`
    : base;
}

function readingTime(article: BlogArticle) {
  const words = [
    article.title,
    article.intro,
    ...article.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs.map((paragraph) => paragraph.text),
      ...section.bullets.map((bullet) => bullet.text),
      ...section.subsections.flatMap((subsection) => [
        subsection.heading,
        ...subsection.paragraphs.map((paragraph) => paragraph.text),
        ...subsection.bullets.map((bullet) => bullet.text),
      ]),
    ]),
  ].join(" ").split(/\s+/).length;

  return Math.max(1, Math.ceil(words / 220));
}

const dynamicGuideSlugs = new Set([
  "wichita-state-university-digital-badge-program-2026-1",
  "how-to-write-an-sop-in-2026-why-generic-and-ai-written-statements-fail-2",
  "study-in-europe-how-to-compare-germany-ireland-france-the-netherlands-finland-spain-italy-and-luxembourg-by-career-fit-3",
  "study-abroad-is-becoming-employment-led-what-indian-students-must-understand-4",
  "is-your-degree-ai-proof-what-students-should-know-before-choosing-a-course-abroad-5",
  "beyond-the-cv-how-studying-in-luxembourg-can-change-the-way-employers-see-you-6",
  "study-in-poland-for-indian-students-cost-career-scope-benefits-and-why-it-makes-sense-in-2026-7",
  "is-your-mba-actually-worth-it-the-roi-question-nobody-asks-8",
  "study-in-europe-for-indian-students-9",
  "luxembourg-for-master-s-mba-students-why-smart-international-students-are-looking-beyond-traditional-study-destinations-10",
  "why-indian-students-should-look-beyond-canada-uk-and-australia-in-2026-is-luxembourg-the-smarter-study-abroad-bet-11",
  "why-choosing-the-right-master-s-program-matters-more-than-ever-12",
  "europe-is-quietly-becoming-the-smartest-place-to-study-abroad-13",
]);

function guideVariant(slug: string) {
  if (slug.includes("scholarship") || slug.includes("funding")) return "funding";
  if (slug.includes("study-in-") || slug.includes("europe")) return "destination";
  if (slug.includes("mba") || slug.includes("master")) return "decision";
  if (slug.includes("employment") || slug.includes("career")) return "career";
  return "guide";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};

  const url = `${siteUrl}/blog/${slug}`;
  return {
    title: `${article.title} | One Window`,
    description: article.intro,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.intro,
      url,
      images: article.imageUrl ? [{ url: article.imageUrl }] : undefined,
    },
  };
}
export async function generateStaticParams() {
  return (await getAllArticles()).map(({ slug }) => ({
    slug,
  }));
}
export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  const isSopGuide = slug === sopGuideSlug;
  const isFulbrightGuide = slug === "fulbright-nehru-masters-fellowship-for-indian-students";
  const isWichitaGuide = slug === "wichita-state-university-digital-badge-program-2026-1";
  const isDynamicGuide = dynamicGuideSlugs.has(slug) || isFulbrightGuide;
  const variant = guideVariant(slug);
  const visibleSections = isSopGuide
    ? article.sections.filter((section) => section.heading !== article.title)
    : article.sections;
  const minutes = readingTime(article);
  const articleUrl = `${siteUrl}/blog/${slug}`;
  const structuredData: WithContext<Article> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.intro,
    image: article.imageUrl || undefined,
    mainEntityOfPage: articleUrl,
    author: { "@type": "Organization", name: "One Window" },
    publisher: { "@type": "Organization", name: "One Window" },
  };

  return (
    <main className="blog-page">
      <Navigation />
      <article className={`blog-article${isDynamicGuide ? " blog-article--sop blog-article--dynamic" : ""}${isFulbrightGuide ? " blog-article--scholarship" : ""}${article.imageUrl ? " blog-article--has-cover" : ""} blog-article--${variant}`}>
        <JsonLd data={[{ ...structuredData, "@context": undefined }, breadcrumbs(["Blog", "/blog"], [article.title, `/blog/${slug}`])]} />
        <div className="shell blog-article-shell">
          <Link className="blog-back-link" href="/blog">
            <ArrowLeft size={16} /> All guides
          </Link>
          <header className="blog-article-header">
            {article.imageUrl ? (
              <figure className="blog-article-cover">
                <Image
                  fill
                  priority
                  unoptimized
                  sizes="100vw"
                  src={article.imageUrl}
                  alt=""
                />
              </figure>
            ) : null}
            <div className="blog-article-heading">
              <p className="blog-tag">
                {isFulbrightGuide ? "SCHOLARSHIP · UNITED STATES" : `${article.tag} · ${article.published}`}
              </p>
              <h1>{article.title}</h1>
              <p className="blog-article-intro">{article.intro}</p>
              {isWichitaGuide ? (
                <>
                  <div className="badge-facts" aria-label="Programme highlights">
                    <span><b>30+</b>badge courses</span><span><b>Online</b>self-paced learning</span><span><b>~8 hours</b>core learning</span><span><b>3 Dec 2026</b>completion deadline</span><span><b>Most funded</b>scholarship-supported</span><span><b>No</b>TOEFL or IELTS</span>
                  </div>
                  <div className="blog-article-actions"><a className="blog-start-link" href="#what-is-the-wichita-state-university-digital-badge-program">Explore the programme <ArrowDown size={17} /></a><a className="blog-source-link" href="https://zfrmz.in/TiBzKqos3D8wbTtTYC6u" target="_blank" rel="noreferrer">Register now <ArrowUpRight size={16} /></a></div>
                </>
              ) : isFulbrightGuide ? (
                <>
                  <div className="scholarship-facts" aria-label="Scholarship details">
                    <span><b>Merit-based</b>Scholarship type</span>
                    <span><b>Postgraduate</b>Study level</span>
                    <span><b>United States</b>Destination</span>
                    <span><b>1–2 years</b>Fellowship period</span>
                  </div>
                  <div className="blog-article-actions"><a className="blog-start-link" href={`#${articleSectionId(visibleSections, 0)}`}>Explore eligibility <ArrowDown size={17} /></a><a className="blog-source-link" href={article.sourceUrl} target="_blank" rel="noreferrer">Official scholarship website <ArrowUpRight size={16} /></a></div>
                </>
              ) : isSopGuide ? (
                <>
                  <div className="blog-article-meta" aria-label="Article details">
                    <span>
                      <Clock3 size={17} /> {minutes} min read
                    </span>
                    <span>
                      <CheckCircle2 size={17} /> Practical 2026 guide
                    </span>
                  </div>
                  <a className="blog-start-link" href={`#${articleSectionId(visibleSections, 0)}`}>
                    Start reading <ArrowDown size={17} />
                  </a>
                </>
              ) : isDynamicGuide ? (
                <div className="blog-article-actions"><a className="blog-start-link" href={`#${articleSectionId(visibleSections, 0)}`}>Start exploring <ArrowDown size={17} /></a><span className="blog-reading-note"><Clock3 size={16} /> {minutes} min read</span></div>
              ) : null}
            </div>
          </header>

          <div className="blog-article-layout">
            {isWichitaGuide ? (
              <nav className="blog-article-toc" aria-label="On this page"><strong>Explore this guide</strong>{[
                ["Programme overview", "what-is-the-wichita-state-university-digital-badge-program"], ["Why badges matter", "why-digital-badges-matter-in-2026"], ["Career benefits", "how-can-the-wsu-digital-badge-program-help-your-career"], ["Who can benefit?", "school-and-undergraduate-students"], ["Course categories", "what-types-of-badge-courses-are-available"], ["Choose your badge", "how-to-choose-the-right-badge-for-your-career"], ["After completion", "how-to-make-the-badge-more-valuable-after-completion"], ["FAQs", "is-the-wsu-digital-badge-program-completely-online"]
              ].map(([label, id]) => <a key={id} href={`#${id}`}>{label}<ArrowUpRight size={14} /></a>)}</nav>
            ) : isDynamicGuide ? (
              <nav className="blog-article-toc" aria-label="On this page">
                <strong>On this page</strong>
                {visibleSections.map((section, index) => (
                  <a key={`${section.heading}-${index}`} href={`#${articleSectionId(visibleSections, index)}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {section.heading}
                  </a>
                ))}
              </nav>
            ) : null}
            <div className="blog-article-body">
              {visibleSections.map((section, index) => (
                  <section
                    id={articleSectionId(visibleSections, index)}
                    className={isDynamicGuide ? "blog-story-section" : undefined}
                    key={`${section.heading}-${index}`}
                  >
                    {isDynamicGuide ? (
                      <div className="blog-section-title">
                        <span className="blog-section-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h2>{section.heading}</h2>
                      </div>
                    ) : (
                      <h2>{section.heading}</h2>
                    )}
                    <div className="blog-section-copy">
                      <RichTextView paragraphs={section.paragraphs} bullets={section.bullets} />
                      {section.subsections.map((subsection, subsectionIndex) => (
                        <div className="blog-subsection" key={`${subsectionIndex}-${subsection.heading}`}>
                          <h3>{subsection.heading}</h3>
                          <RichTextView paragraphs={subsection.paragraphs} bullets={subsection.bullets} />
                        </div>
                      ))}
                    </div>
                  </section>
              ))}
            </div>
          </div>
          {isSopGuide ? (
            <aside className="blog-article-cta">
              <div>
                <span>SOP review</span>
                <h2>Make the statement sound unmistakably like you.</h2>
                <p>Get a clear, honest review before you submit your 2026 application.</p>
              </div>
              <Link className="button button-primary" href="/#consultation">
                Book free counselling <ArrowUpRight size={16} />
              </Link>
            </aside>
          ) : isWichitaGuide ? (
            <aside className="blog-article-cta"><div><span>Wichita State opportunity</span><h2>Build skills beyond your degree.</h2><p>Explore a new subject, develop a focused skill and experience international university-level online learning.</p></div><div className="blog-cta-actions"><a className="button button-light" href="https://onewindow.co/wsu/" target="_blank" rel="noreferrer">Know more <ArrowUpRight size={16} /></a><a className="button button-primary" href="https://zfrmz.in/TiBzKqos3D8wbTtTYC6u" target="_blank" rel="noreferrer">Register <ArrowUpRight size={16} /></a></div></aside>
          ) : isFulbrightGuide ? (
            <aside className="blog-article-cta">
              <div><span>One Window guidance</span><h2>Your master’s journey starts with the right guidance.</h2><p>Understand scholarships, university requirements and application steps with a clearer plan.</p></div>
              <Link className="button button-primary" href="/#consultation">Get expert guidance <ArrowUpRight size={16} /></Link>
            </aside>
          ) : (
            <Link className="button button-primary" href="/#consultation">
              Book free counselling <ArrowUpRight size={16} />
            </Link>
          )}
        </div>
      </article>
      <RelatedArticles articles={relatedTo(article, await getAllArticles())} />
      <Footer />
    </main>
  );
}
