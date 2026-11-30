import { CountryLandingLayout } from "../country-landing-layout";
import { hongKong } from "../../countries-content/hong-kong";

export default function HongKongPage() {
  return <CountryLandingLayout content={hongKong} />;
}

export const metadata = {
  title: "Study in Hong Kong | One Window",
  description: "Universities, costs, visas and scholarships for studying in Hong Kong, with expert guidance from One Window.",
};
