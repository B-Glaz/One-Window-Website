import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";
import "./styles/icon-motion.css";
import "./styles/aperture.css";
import "./styles/details.css";
import { ApertureTransitions, apertureRevealScript, speculationRules } from "./components/aperture-transitions";
import { OfflineSupport } from "./components/offline-support";
import { siteUrl } from "./lib/site";
import { SiteDetails } from "./components/site-details";
import { EasterEggs } from "./components/easter-eggs";
import { SiteSearch } from "./components/site-search";
import { LeadGate } from "./components/lead-gate";
import { MobileCallBar } from "./components/mobile-call-bar";
import { OrganizationJsonLd } from "./components/organization-json-ld";
import { LinkBehaviorPolicy } from "./components/link-behavior-policy";
import "./styles/search-and-call-bar.css";
import "./styles/system.css";
import "./styles/polish.css"; // last: audit fixes and the Liquid Glass layer have the final word
import "./styles/ambient.css"; // homepage atmosphere on inner pages
import "./styles/cookie-banner.css"; // looks only: restyles the Zoho PageSense cookie bar
import "./styles/header-actions.css"; // search, theme and Free consultation as one matched set
import "./styles/finish.css"; // HIG pass: solid content cards, concentric corners
import { ZohoPageSense } from "./components/zoho-pagesense";
import { AnimationBudget } from "./components/animation-budget";
import { LiquidGlassFilter } from "./components/liquid-glass-filter";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), // full addresses for link previews (otherwise localhost)
  title: "One Window | Study Abroad Guidance",
  description:
    "Expert study abroad guidance, destination discovery and personalised counselling from One Window.",
  openGraph: {
    type: "website",
    siteName: "One Window",
    // Link previews (WhatsApp, LinkedIn, Facebook) need JPG/PNG: 1200x630 crop of campus-collaboration.
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Students working together on a university campus" }],
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon-48.png", // small copies of one-window-orbital-logo.png (477 KB) for tabs and home screens
    shortcut: "/icon-48.png",
    apple: "/icon-180.png",
  },
};
// Phones: draw edge to edge (safe-area padding then works) and tint the status bar to the page.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fdfefe",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(()=>{try{const t=localStorage.getItem('ow-theme');const d=location.pathname.startsWith('/landingpage/')?'light':t==='dark'?'dark':'light';document.documentElement.dataset.theme=d;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=d==='dark'?'#06152d':'#fdfefe'}catch{document.documentElement.dataset.theme='light'}})()`,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: apertureRevealScript }} />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: speculationRules }} />
      </head>
      <body>
        <LiquidGlassFilter />
        <LinkBehaviorPolicy />
        <OrganizationJsonLd />
        <ApertureTransitions />
        <SiteDetails />
        <EasterEggs />
        <SiteSearch />
        <MobileCallBar />
        <LeadGate />
        <ZohoPageSense />
        <AnimationBudget />
        <OfflineSupport />
        {children}
      </body>
    </html>
  );
}
