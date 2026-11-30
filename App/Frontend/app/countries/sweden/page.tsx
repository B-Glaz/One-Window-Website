import { CountryLandingLayout } from "../country-landing-layout";
import { sweden } from "../../countries-content/sweden";

export default function SwedenPage() {
  return <CountryLandingLayout content={sweden} />;
}

export const metadata = {
  title: "Study in Sweden | One Window",
  description: "Universities, costs, visas and scholarships for studying in Sweden, with expert guidance from One Window.",
};
