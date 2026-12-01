import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function IrelandPage() {
  return <CountryGuidePage guide={getCountryGuide("ireland")} />;
}

export const metadata = {
  title: "Study in Ireland | One Window",
  description: "Universities, costs, visas and scholarships for studying in Ireland, with expert guidance from One Window.",
};
