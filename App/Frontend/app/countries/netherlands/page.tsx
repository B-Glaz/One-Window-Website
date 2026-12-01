import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function NetherlandsPage() {
  return <CountryGuidePage guide={getCountryGuide("netherlands")} />;
}

export const metadata = {
  title: "Study in the Netherlands | One Window",
  description: "Universities, costs, visas and scholarships for studying in the Netherlands, with expert guidance from One Window.",
};
