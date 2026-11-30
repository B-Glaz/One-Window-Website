import { CountryLandingLayout } from "../country-landing-layout";
import { denmark } from "../../countries-content/denmark";

export default function DenmarkPage() {
  return <CountryLandingLayout content={denmark} />;
}

export const metadata = {
  title: "Study in Denmark | One Window",
  description: "Universities, costs, visas and scholarships for studying in Denmark, with expert guidance from One Window.",
};
