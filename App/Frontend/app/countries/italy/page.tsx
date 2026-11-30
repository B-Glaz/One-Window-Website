import { CountryLandingLayout } from "../country-landing-layout";
import { italy } from "../../countries-content/italy";

export default function ItalyPage() {
  return <CountryLandingLayout content={italy} />;
}

export const metadata = {
  title: "Study in Italy | One Window",
  description: "Universities, costs, visas and scholarships for studying in Italy, with expert guidance from One Window.",
};
