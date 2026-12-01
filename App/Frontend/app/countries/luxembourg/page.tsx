import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function LuxembourgPage() {
  return <CountryGuidePage guide={getCountryGuide("luxembourg")} />;
}

export const metadata = {
  title: "Study in Luxembourg | One Window",
  description: "Universities, costs, visas and scholarships for studying in Luxembourg, with expert guidance from One Window.",
};
