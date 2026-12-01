import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function SwitzerlandPage() {
  return <CountryGuidePage guide={getCountryGuide("switzerland")} />;
}

export const metadata = {
  title: "Study in Switzerland | One Window",
  description: "Universities, costs, visas and scholarships for studying in Switzerland, with expert guidance from One Window.",
};
