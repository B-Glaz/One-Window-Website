import { CountryGuidePage } from "../country-guide";
import { getCountryGuide } from "../../lib/content/countries";

export default function SingaporePage() {
  return <CountryGuidePage guide={getCountryGuide("singapore")} />;
}

export const metadata = {
  title: "Study in Singapore | One Window",
  description: "Universities, costs, visas and scholarships for studying in Singapore, with expert guidance from One Window.",
};
