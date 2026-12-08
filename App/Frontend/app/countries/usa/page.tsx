import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function UsaPage() {
  return <CountryGuidePage guide={getCountryGuide("usa")} />;
}

export const metadata = {
  title: "Study in the USA | One Window",
  description: "Universities, costs, visas and scholarships for studying in the USA, with expert guidance from One Window.",
};
