import { CountryLandingLayout } from "../country-landing-layout";
import { switzerland } from "../../countries-content/switzerland";

export default function SwitzerlandPage() {
  return <CountryLandingLayout content={switzerland} />;
}

export const metadata = {
  title: "Study in Switzerland | One Window",
  description: "Universities, costs, visas and scholarships for studying in Switzerland, with expert guidance from One Window.",
};
