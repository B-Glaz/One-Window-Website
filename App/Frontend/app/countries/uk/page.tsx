import { CountryLanding } from "../../landingpage/country-landing";
import { ukLandingContent } from "../../countries-content/uk-landing";

export default function UkPage() {
  return <CountryLanding code="uk" content={ukLandingContent} formPlacement="bottom" />;
}

export const metadata = {
  title: "Study in the UK | One Window",
  description: "Universities, costs, visas and scholarships for studying in the UK, with expert guidance from One Window.",
};
