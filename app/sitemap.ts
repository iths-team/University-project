import type { MetadataRoute } from "next";
import { getCourseDestination } from "@/lib/course-catalogue";
import { allRoutePages, navigationPublication } from "@/lib/site-map";
import { isResearchPageAvailable } from "@/lib/research";

const siteUrl = "https://ithsedu.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const canonicalPages = allRoutePages.filter(({ href }) => {
    if (getCourseDestination(href) !== href) return false;
    return !href.startsWith("/research/") || isResearchPageAvailable(href, navigationPublication);
  });

  const pages: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1, lastModified },
    ...canonicalPages.map(({ href }) => ({
      url: new URL(href, siteUrl).toString(),
      lastModified,
      changeFrequency: href.startsWith("/admissions/") ? "monthly" as const : "weekly" as const,
      priority: href === "/admissions/" || href === "/academics/" || href === "/campuses/" ? 0.9 : 0.7,
    })),
    { url: `${siteUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.2, lastModified },
    { url: `${siteUrl}/iths-teachers-day-2026-celebration`, changeFrequency: "yearly", priority: 0.3, lastModified },
    { url: `${siteUrl}/orientation-cum-induction-programme-2026-iths`, changeFrequency: "yearly", priority: 0.3, lastModified },
  ];

  return [...new Map(pages.map(page => [page.url, page])).values()];
}
