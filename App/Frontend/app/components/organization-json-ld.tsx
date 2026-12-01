import type { EducationalOrganization, WithContext } from "schema-dts";
import { siteUrl } from "../lib/site";

const organization: WithContext<EducationalOrganization> = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "One Window",
  url: siteUrl,
  logo: `${siteUrl}/one-window-orbital-logo.png`,
  telephone: "+91 91548 98944",
  email: "info@onewindow.co",
  sameAs: [
    "https://www.facebook.com/onewindow",
    "https://www.instagram.com/onewindowedu/",
    "https://www.linkedin.com/company/one-window-overseas-education-pvt-ltd./",
    "https://www.youtube.com/@onewindowedu",
    "https://x.com/onewindowhyd",
  ],
};

/** Tells search engines who runs the site (name, logo, contact, social profiles). */
export function OrganizationJsonLd() {
  // JSON.stringify output with "<" escaped cannot break out of the script tag.
  const json = JSON.stringify(organization).replace(/</g, "\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
