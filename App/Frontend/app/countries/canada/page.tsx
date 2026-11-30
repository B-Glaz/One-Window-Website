import { CountryLandingLayout } from "../country-landing-layout";
import { canada } from "../../countries-content/canada";

export default function CanadaPage() {
  return <CountryLandingLayout content={canada} />;
}

export const metadata = {
  title: "Study in Canada | One Window",
  description: "Universities, costs, visas and scholarships for studying in Canada, with expert guidance from One Window.",
};
