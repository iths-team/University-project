import type { Metadata } from "next";
import { headers } from "next/headers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteMotion } from "@/components/site-motion";
import { SiteChatbot } from "@/components/site-chatbot";
import { siteConfig } from "@/lib/site-config";
import { HomeNotices } from "@/components/home-notices";
import "./globals.css";
import "./homepage.css";
import "./header.css";
import "./home-sections.css";
import "./page-visual-motion.css";
import "./responsive.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} (ITHS)`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Biomedical science courses from B.Sc to PhD, clinical embryology to neuroscience. The partner university at your campus awards the degree or diploma.",
  metadataBase: new URL("https://ithsedu.in"),
  alternates: { canonical: "https://ithsedu.in/" },
  appleWebApp: {
    title: siteConfig.shortName,
  },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = (await headers()).get("x-pathname") || "";
  const isAdminRoute = pathname.startsWith("/admin");
  const isHomeRoute = pathname === "/" || pathname === "";
  return (
    <html lang="en">
      <head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "EducationalOrganization", "@id": "https://ithsedu.in/#organization", name: siteConfig.name, alternateName: "ITHS", url: "https://ithsedu.in/", logo: "https://ithsedu.in/iths-logo.webp", foundingDate: "2023", telephone: "+91-7696614978" }, { "@type": "WebSite", "@id": "https://ithsedu.in/#website", url: "https://ithsedu.in/", name: siteConfig.name, publisher: { "@id": "https://ithsedu.in/#organization" } }] }).replace(/</g, "\\u003c") }} /><script async src="https://www.googletagmanager.com/gtm.js?id=GTM-P6W786QQ" /><script dangerouslySetInnerHTML={{ __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());` }} /></head>
      <body className={isAdminRoute ? `admin-shell${pathname === "/admin/login" ? " admin-login-shell" : ""}` : undefined}>
        {!isAdminRoute && <a className="skip-link" href="#main-content">Skip to content</a>}
        {!isAdminRoute && isHomeRoute && <HomeNotices />}
        {!isAdminRoute && <SiteHeader />}
        {children}
        {!isAdminRoute && <SiteFooter />}
        {!isAdminRoute && <SiteMotion />}
        {!isAdminRoute && <SiteChatbot />}
      </body>
    </html>
  );
}
