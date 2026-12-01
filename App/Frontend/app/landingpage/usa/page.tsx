import type { Metadata } from "next";
import { CountryLanding } from "../country-landing";
import { usaLandingContent } from "../../countries-content/usa-landing";

export const metadata: Metadata = {
  title: "Study in USA for Indian Students | One Window",
  description:
    "Plan your USA education journey with guidance on universities, eligibility, applications, costs, scholarships, F-1 visas and student life.",
  openGraph: {
    title: "Study in USA for Indian Students | One Window",
    description:
      "A practical guide to USA universities, admissions, costs, scholarships, visas and career preparation.",
    type: "website",
  },
};

export default function UsaLandingRoute() {
  return <CountryLanding code="usa" content={usaLandingContent} />;
}

