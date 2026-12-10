// Search-result data (schema.org JSON-LD) built only from content already on the page.
// Google uses it for breadcrumbs, event dates and FAQ answers in results.
import { siteUrl } from "./site";

type Json = Record<string, unknown>;

/** Renders JSON-LD safely: "<" is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: Json | Json[] }) {
  const graph = Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data } : { "@context": "https://schema.org", ...data };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}

/** Home › … › current page. Each step is [name, path]. */
export function breadcrumbs(...steps: Array<[string, string]>): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...steps].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${path === "/" ? "" : path}` })),
  };
}

/** FAQPage from question/answer pairs as shown on the page (plain text). */
export function faqPage(items: Array<{ question: string; answer: string }>): Json | null {
  const valid = items.filter((q) => q.question.trim() && q.answer.trim());
  if (!valid.length) return null;
  return {
    "@type": "FAQPage",
    mainEntity: valid.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } })),
  };
}
