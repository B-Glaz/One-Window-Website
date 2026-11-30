import { CountryLandingLayout } from "../country-landing-layout";
import { australia } from "../../countries-content/australia";

export default function AustraliaPage() {
  return <CountryLandingLayout content={australia} />;
}

export const metadata = {
  title: "Study in Australia | One Window",
  description: "Universities, costs, visas and scholarships for studying in Australia, with expert guidance from One Window.",
};
