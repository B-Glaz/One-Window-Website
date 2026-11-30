import { DevelopmentPage } from "../components/development-page";
export default function NewsroomPage() {
  return (
    <DevelopmentPage
      eyebrow="NewsRoom"
      title="The world of study abroad, in focus."
      description="Updates, opportunities and important changes are being brought together here. Check back soon for the first edition of One Window NewsRoom."
      accent="development-aqua"
    />
  );
}

export const metadata = {
  title: "Newsroom | One Window",
  description: "News and announcements from One Window.",
};
