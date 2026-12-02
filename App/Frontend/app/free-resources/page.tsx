import { DevelopmentPage } from "../components/development-page";
export default function FreeResourcesPage() {
  return (
    <DevelopmentPage
      eyebrow="Free resources"
      title="Useful guidance, being prepared for you."
      description="Practical checklists, destination guides and planning tools are on their way. We’re shaping a resource library that helps you move forward with more clarity."
      accent="development-blue"
    />
  );
}

// Not finished yet: kept out of search results until it has real content.
export const metadata = {
  robots: { index: false, follow: true },
  title: "Free Study Abroad Resources | One Window",
  description: "Free tools, checklists and guides for planning study abroad.",
};
