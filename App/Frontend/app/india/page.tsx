import { redirect } from "next/navigation";
export default function Page() {
  redirect("/for-indian-universities");
}

export const metadata = {
  title: "Study in India | One Window",
  description: "Guidance for studying at leading universities in India.",
};
