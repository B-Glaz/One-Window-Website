import { CountryLandingLayout } from "../country-landing-layout";
import { dubai } from "../../countries-content/dubai";

export default function DubaiPage() {
  return <CountryLandingLayout content={dubai} />;
}

export const metadata = {
  title: "Study in Dubai | One Window",
  description: "Universities, costs, visas and scholarships for studying in Dubai, with expert guidance from One Window.",
};
