import { CountryLandingLayout } from "../country-landing-layout";
import { germany } from "../../countries-content/germany";

export default function GermanyPage() {
  return <CountryLandingLayout content={germany} />;
}

export const metadata = {
  title: "Study in Germany | One Window",
  description: "Universities, costs, visas and scholarships for studying in Germany, with expert guidance from One Window.",
};
