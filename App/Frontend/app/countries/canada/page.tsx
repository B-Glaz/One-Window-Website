import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function CanadaPage() {
  return <CountryGuidePage guide={getCountryGuide("canada")} />;
}

export const metadata = {
  title: "Study in Canada | One Window",
  description: "Universities, costs, visas and scholarships for studying in Canada, with expert guidance from One Window.",
};
