import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function GermanyPage() {
  return <CountryGuidePage guide={getCountryGuide("germany")} />;
}

export const metadata = {
  title: "Study in Germany | One Window",
  description: "Universities, costs, visas and scholarships for studying in Germany, with expert guidance from One Window.",
};
