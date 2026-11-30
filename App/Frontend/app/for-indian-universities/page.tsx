import { InstitutionalPage, institutionPages } from "../institution-pages";
export default function Page() {
  return <InstitutionalPage page={institutionPages.indian} />;
}

export const metadata = {
  title: "For Indian Universities | One Window",
  description: "International partnerships and pathways with One Window.",
};
