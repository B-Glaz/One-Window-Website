import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function SpainPage() {
  return <CountryGuidePage guide={getCountryGuide("spain")} />;
}

export const metadata = {
  title: "Study in Spain | One Window",
  description: "Universities, costs, visas and scholarships for studying in Spain, with expert guidance from One Window.",
};
