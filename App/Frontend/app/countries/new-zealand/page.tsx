import { CountryLandingLayout } from "../country-landing-layout";
import { newZealand } from "../../countries-content/new-zealand";

export default function NewZealandPage() {
  return <CountryLandingLayout content={newZealand} />;
}

export const metadata = {
  title: "Study in New Zealand | One Window",
  description: "Universities, costs, visas and scholarships for studying in New Zealand, with expert guidance from One Window.",
};
