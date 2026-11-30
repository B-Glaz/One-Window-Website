import { CountryLandingLayout } from "../country-landing-layout";
import { netherlands } from "../../countries-content/netherlands";

export default function NetherlandsPage() {
  return <CountryLandingLayout content={netherlands} />;
}

export const metadata = {
  title: "Study in the Netherlands | One Window",
  description: "Universities, costs, visas and scholarships for studying in the Netherlands, with expert guidance from One Window.",
};
