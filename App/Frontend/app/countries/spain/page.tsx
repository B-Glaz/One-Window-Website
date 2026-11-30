import { CountryLandingLayout } from "../country-landing-layout";
import { spain } from "../../countries-content/spain";

export default function SpainPage() {
  return <CountryLandingLayout content={spain} />;
}

export const metadata = {
  title: "Study in Spain | One Window",
  description: "Universities, costs, visas and scholarships for studying in Spain, with expert guidance from One Window.",
};
