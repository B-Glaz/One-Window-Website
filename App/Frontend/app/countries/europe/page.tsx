import { CountryLandingLayout } from "../country-landing-layout";
import { europe } from "../../countries-content/europe";

export default function EuropePage() {
  return <CountryLandingLayout content={europe} />;
}

export const metadata = {
  title: "Study in Europe | One Window",
  description: "Universities, costs, visas and scholarships for studying in Europe, with expert guidance from One Window.",
};
