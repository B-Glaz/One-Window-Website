import { redirect } from "next/navigation";

export default function BachelorsPage() {
  redirect("/services/bachelors");
}

export const metadata = {
  title: "Bachelor's Abroad Guidance | One Window",
  description: "Plan undergraduate study abroad with expert course, university and application guidance.",
};
