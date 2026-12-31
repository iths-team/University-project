import type { MetadataRoute } from "next";
import { getCourseDestination } from "@/lib/course-catalogue";
import { allRoutePages, navigationPublication } from "@/lib/site-map";
import { isResearchPageAvailable } from "@/lib/research";

const siteUrl = "https://ithsedu.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const canonicalPages = allRoutePages.filter(({ href }) => {
    if (["/about/approvals-and-recognition/", "/blog/", "/events/", "/placed-students/", "/wellness-studio/", "/iths-teachers-day-2026-celebration/", "/orientation-cum-induction-programme-2026-iths/", "/admissions/scholarships-iths-set/"].includes(href)) return false;
    if (href.startsWith("/academics/")) return false;
    if (getCourseDestination(href) !== href) return false;
    return !href.startsWith("/research/") || isResearchPageAvailable(href, navigationPublication);
  });

  const pages: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    ...canonicalPages.map(({ href }) => ({
      url: new URL(href, siteUrl).toString(),
      changeFrequency: href.startsWith("/admissions/") ? "monthly" as const : "weekly" as const,
      priority: href === "/admissions/" || href === "/academics/" || href === "/campuses/" ? 0.9 : 0.7,
    })),
    { url: `${siteUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
  ];

  return [...new Map(pages.map(page => [page.url, page])).values()];
}
