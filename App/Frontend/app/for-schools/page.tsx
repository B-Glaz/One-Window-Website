import { InstitutionalPage, institutionPages } from "../institution-pages";
export default function Page() {
  return <InstitutionalPage page={institutionPages.schools} />;
}

export const metadata = {
  title: "For Schools | One Window",
  description: "Career and university guidance programmes for schools.",
};
