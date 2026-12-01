import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function SwedenPage() {
  return <CountryGuidePage guide={getCountryGuide("sweden")} />;
}

export const metadata = {
  title: "Study in Sweden | One Window",
  description: "Universities, costs, visas and scholarships for studying in Sweden, with expert guidance from One Window.",
};
