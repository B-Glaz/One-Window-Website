import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function UkPage() {
  return <CountryGuidePage guide={getCountryGuide("uk")} />;
}

export const metadata = {
  title: "Study in the UK | One Window",
  description: "Universities, costs, visas and scholarships for studying in the UK, with expert guidance from One Window.",
};
