import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function FrancePage() {
  return <CountryGuidePage guide={getCountryGuide("france")} />;
}

export const metadata = {
  title: "Study in France | One Window",
  description: "Universities, costs, visas and scholarships for studying in France, with expert guidance from One Window.",
};
