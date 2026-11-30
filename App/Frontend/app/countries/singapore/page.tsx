import { CountryLandingLayout } from "../country-landing-layout";
import { singapore } from "../../countries-content/singapore";

export default function SingaporePage() {
  return <CountryLandingLayout content={singapore} />;
}

export const metadata = {
  title: "Study in Singapore | One Window",
  description: "Universities, costs, visas and scholarships for studying in Singapore, with expert guidance from One Window.",
};
