import { CountryLandingLayout } from "../country-landing-layout";
import { ireland } from "../../countries-content/ireland";

export default function IrelandPage() {
  return <CountryLandingLayout content={ireland} />;
}

export const metadata = {
  title: "Study in Ireland | One Window",
  description: "Universities, costs, visas and scholarships for studying in Ireland, with expert guidance from One Window.",
};
