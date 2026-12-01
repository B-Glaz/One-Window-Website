import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function AustraliaPage() {
  return <CountryGuidePage guide={getCountryGuide("australia")} />;
}

export const metadata = {
  title: "Study in Australia | One Window",
  description: "Universities, costs, visas and scholarships for studying in Australia, with expert guidance from One Window.",
};
