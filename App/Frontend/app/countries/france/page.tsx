import { CountryLandingLayout } from "../country-landing-layout";
import { france } from "../../countries-content/france";

export default function FrancePage() {
  return <CountryLandingLayout content={france} />;
}

export const metadata = {
  title: "Study in France | One Window",
  description: "Universities, costs, visas and scholarships for studying in France, with expert guidance from One Window.",
};
