import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function ItalyPage() {
  return <CountryGuidePage guide={getCountryGuide("italy")} />;
}

export const metadata = {
  title: "Study in Italy | One Window",
  description: "Universities, costs, visas and scholarships for studying in Italy, with expert guidance from One Window.",
};
