import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function NewZealandPage() {
  return <CountryGuidePage guide={getCountryGuide("new-zealand")} />;
}

export const metadata = {
  title: "Study in New Zealand | One Window",
  description: "Universities, costs, visas and scholarships for studying in New Zealand, with expert guidance from One Window.",
};
