import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function DenmarkPage() {
  return <CountryGuidePage guide={getCountryGuide("denmark")} />;
}

export const metadata = {
  title: "Study in Denmark | One Window",
  description: "Universities, costs, visas and scholarships for studying in Denmark, with expert guidance from One Window.",
};
