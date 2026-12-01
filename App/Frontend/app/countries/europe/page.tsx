import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function EuropePage() {
  return <CountryGuidePage guide={getCountryGuide("europe")} />;
}

export const metadata = {
  title: "Study in Europe | One Window",
  description: "Universities, costs, visas and scholarships for studying in Europe, with expert guidance from One Window.",
};
