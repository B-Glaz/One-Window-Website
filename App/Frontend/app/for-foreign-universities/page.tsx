import { InstitutionalPage, institutionPages } from "../institution-pages";
export default function Page() {
  return <InstitutionalPage page={institutionPages.foreign} />;
}

export const metadata = {
  title: "For Foreign Universities | One Window",
  description: "Partner with One Window to reach well-prepared Indian students.",
};
