import { CountryLandingLayout } from "../country-landing-layout";
import { luxembourg } from "../../countries-content/luxembourg";

export default function LuxembourgPage() {
  return <CountryLandingLayout content={luxembourg} />;
}

export const metadata = {
  title: "Study in Luxembourg | One Window",
  description: "Universities, costs, visas and scholarships for studying in Luxembourg, with expert guidance from One Window.",
};
