import type { Metadata } from "next";
import { headers } from "next/headers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteMotion } from "@/components/site-motion";
import { SiteChatbot } from "@/components/site-chatbot";
import { siteConfig } from "@/lib/site-config";
import { HomeNotices } from "@/components/home-notices";
import { getLatestUpdates } from "@/lib/latest-updates";
import { getChatbotContent } from "@/lib/chatbot-content";
import "./globals.css";
import "./homepage.css";
import "./header.css";
import "./home-sections.css";
import "./page-visual-motion.css";
import "./responsive.css";

export const metadata: Metadata = {
  title: {
    default: "Institute of Translational Health Science (ITHS)",
    template: "%s | ITHS",
  },
  description: "Biomedical science courses from B.Sc to PhD, clinical embryology to neuroscience. The partner university at your campus awards the degree or diploma.",
  metadataBase: new URL("https://ithsedu.in"),
  alternates: { canonical: "https://ithsedu.in/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: "ITHS | Health Science Courses from B.Sc to PhD",
    description: "Explore health science courses, specialist departments, admissions and partner campuses at ITHS.",
    url: "https://ithsedu.in/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Institute of Translational Health Science" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ITHScience",
    title: "ITHS | Health Science Courses from B.Sc to PhD",
    description: "Explore health science courses, specialist departments, admissions and partner campuses at ITHS.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: { google: "uFutFXiLZYOwti6MCU14m2l6k3CzmE2Vt2vL-obRtn4" },
  appleWebApp: {
    title: siteConfig.shortName,
  },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = (await headers()).get("x-pathname") || "";
  const isAdminRoute = pathname.startsWith("/admin");
  const isHomeRoute = pathname === "/" || pathname === "";
  const notices = !isAdminRoute && isHomeRoute ? await getLatestUpdates() : undefined;
  const chatbotContent = !isAdminRoute ? await getChatbotContent() : undefined;
  return (
    <html lang="en">
      <head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "EducationalOrganization", "@id": "https://ithsedu.in/#organization", name: siteConfig.name, alternateName: ["ITHS", "Institute of Translational Health Sciences"], url: "https://ithsedu.in/", logo: { "@type": "ImageObject", url: "https://ithsedu.in/iths-logo.webp" }, image: "https://ithsedu.in/opengraph-image", email: siteConfig.admissionsEmail, foundingDate: "2023", telephone: "+91-7696614978", address: { "@type": "PostalAddress", streetAddress: "VPO Sahauran, Tehsil Kharar, District Mohali", addressRegion: "Punjab", postalCode: "140104", addressCountry: "IN" }, contactPoint: [{ "@type": "ContactPoint", contactType: "admissions", telephone: "+91-7696614978", email: siteConfig.admissionsEmail, areaServed: "IN", availableLanguage: ["en", "hi"] }], sameAs: ["https://www.facebook.com/TranslationalHealthScience", "https://www.instagram.com/translationalhealthscience", "https://www.youtube.com/@TranslationalHealthScience"] }, { "@type": "WebSite", "@id": "https://ithsedu.in/#website", url: "https://ithsedu.in/", name: siteConfig.name, alternateName: ["ITHS", "Institute of Translational Health Sciences"], publisher: { "@id": "https://ithsedu.in/#organization" }, potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: "https://ithsedu.in/search/?q={search_term_string}" }, "query-input": "required name=search_term_string" } }] }).replace(/</g, "\\u003c") }} /><script async src="https://www.googletagmanager.com/gtm.js?id=GTM-P6W786QQ" /><script dangerouslySetInnerHTML={{ __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());` }} /></head>
      <body className={isAdminRoute ? `admin-shell${pathname === "/admin/login" ? " admin-login-shell" : ""}` : undefined}>
        {!isAdminRoute && <a className="skip-link" href="#main-content">Skip to content</a>}
        {!isAdminRoute && isHomeRoute && <HomeNotices notices={notices} />}
        {!isAdminRoute && <SiteHeader />}
        {children}
        {!isAdminRoute && <SiteFooter />}
        {!isAdminRoute && <SiteMotion />}
        {!isAdminRoute && chatbotContent && <SiteChatbot content={chatbotContent} />}
      </body>
    </html>
  );
}
