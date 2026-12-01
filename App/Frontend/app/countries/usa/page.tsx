import { CountryLanding } from "../../landingpage/country-landing";
import { usaLandingContent } from "../../countries-content/usa-landing";

export default function UsaPage() {
  return <CountryLanding code="usa" content={usaLandingContent} formPlacement="bottom" />;
}

export const metadata = {
  title: "Study in the USA | One Window",
  description: "Universities, costs, visas and scholarships for studying in the USA, with expert guidance from One Window.",
};
