import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function HongKongPage() {
  return <CountryGuidePage guide={getCountryGuide("hong-kong")} />;
}

export const metadata = {
  title: "Study in Hong Kong | One Window",
  description: "Universities, costs, visas and scholarships for studying in Hong Kong, with expert guidance from One Window.",
};
