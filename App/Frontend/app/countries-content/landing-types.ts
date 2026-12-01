// The shape every country landing page (/landingpage/<country>) is built from.
// To add a country: copy usa-landing.ts, change the words, and add a page.tsx that renders <CountryLanding />.

type Pair = readonly [string, string];
type Triple = readonly [string, string, string];

/** A link to one of the page's `sources`, by its position in that list (0 = first). */
export type SourceLink = { readonly label: string; readonly source: number };

/** Headings and short notes that sit around the lists on the page. */
export type LandingPageCopy = {
  readonly countryName: string;
  readonly overview: { readonly title: string; readonly text: string };
  readonly universitiesTitle: string;
  readonly eligibility: { readonly title: string; readonly copy: string };
  readonly applications: { readonly title: string; readonly copy: string };
  readonly cost: { readonly title: string; readonly copy: string; readonly note: string; readonly link: SourceLink };
  readonly scholarships: { readonly title: string; readonly copy: string; readonly guide?: { readonly label: string; readonly href: string } };
  readonly visa: {
    readonly title: string;
    readonly copy: string;
    readonly link: SourceLink;
    readonly card: { readonly label: string; readonly title: string; readonly text: string };
  };
  readonly intakesTitle: string;
  readonly lifeTitle: string;
  readonly careers: { readonly title: string; readonly copy: string; readonly link?: SourceLink };
  readonly faqTitle: string;
  readonly formTitle: string;
};

export type LandingContent = {
  readonly phone: { readonly display: string; readonly href: string };
  readonly navigation: readonly Pair[];
  readonly hero: {
    /** Not shown: small labels above headings were removed site-wide. */
    readonly eyebrow?: string;
    readonly proofPoints?: readonly string[];
    readonly title: string;
    readonly description: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
    readonly formEyebrow: string;
    readonly formTitle: string;
    readonly image: string;
    readonly imageAlt: string;
  };
  readonly highlights: readonly Pair[];
  readonly reasons: readonly Pair[];
  readonly universities: { readonly intro: string; readonly types: readonly Pair[]; readonly fields: readonly string[] };
  readonly eligibility: readonly Pair[];
  readonly eligibilityCta: { readonly eyebrow: string; readonly title: string; readonly label: string };
  readonly admissions: readonly Triple[];
  readonly costs: readonly Triple[];
  readonly scholarships: readonly Pair[];
  readonly visaSteps: readonly string[];
  readonly intakes: readonly Pair[];
  readonly life: { readonly image: string; readonly imageAlt: string; readonly items: readonly Pair[] };
  readonly careers: readonly Pair[];
  readonly faqs: readonly Pair[];
  readonly finalCta: { readonly eyebrow?: string; readonly title: string; readonly description: string; readonly benefits: readonly string[] };
  readonly mobileCta: string;
  readonly sources: readonly Pair[];
  readonly page: LandingPageCopy;
};
