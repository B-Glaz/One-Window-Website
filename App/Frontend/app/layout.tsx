import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";
import "./styles/icon-motion.css";
import "./styles/aperture.css";
import "./styles/details.css";
import { ApertureTransitions } from "./components/aperture-transitions";
import { SiteDetails } from "./components/site-details";
import { EasterEggs } from "./components/easter-eggs";
import { SiteSearch } from "./components/site-search";
import { MobileCallBar } from "./components/mobile-call-bar";
import { OrganizationJsonLd } from "./components/organization-json-ld";
import { LinkBehaviorPolicy } from "./components/link-behavior-policy";
import "./styles/search-and-call-bar.css";
import "./styles/system.css"; // last: the design system has the final word
export const metadata: Metadata = {
  title: "One Window | Study Abroad Guidance",
  description:
    "Expert study abroad guidance, destination discovery and personalised counselling from One Window.",
  icons: {
    icon: "/one-window-orbital-logo.png",
    shortcut: "/one-window-orbital-logo.png",
    apple: "/one-window-orbital-logo.png",
  },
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
            __html: `(()=>{try{const t=localStorage.getItem('ow-theme');document.documentElement.dataset.theme=location.pathname.startsWith('/landingpage/')?'light':t==='dark'?'dark':'light'}catch{document.documentElement.dataset.theme='light'}})()`,
          }}
        />
      </head>
      <body>
        <LinkBehaviorPolicy />
        <OrganizationJsonLd />
        <ApertureTransitions />
        <SiteDetails />
        <EasterEggs />
        <SiteSearch />
        <MobileCallBar />
        {children}
      </body>
    </html>
  );
}
