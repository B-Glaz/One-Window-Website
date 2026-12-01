import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function DubaiPage() {
  return <CountryGuidePage guide={getCountryGuide("dubai")} />;
}

export const metadata = {
  title: "Study in Dubai | One Window",
  description: "Universities, costs, visas and scholarships for studying in Dubai, with expert guidance from One Window.",
};
