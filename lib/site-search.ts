import { allRoutePages, pageDescriptions, type SitePage } from "@/lib/site-map";

const searchPages: SitePage[] = allRoutePages.map(page => ({
  ...page,
  description: page.description ?? pageDescriptions[page.href] ?? "",
}));

export function searchSitePages(query: string): SitePage[] {
  const normalizedQuery = query.trim().toLocaleLowerCase("en-IN");
  const terms = normalizedQuery.split(/\s+/).filter(Boolean);
  if (!terms.length) return [];

  return searchPages
    .map(page => {
      const title = page.title.toLocaleLowerCase("en-IN");
      const text = `${title} ${page.description ?? ""}`.toLocaleLowerCase("en-IN");
      if (!terms.every(term => text.includes(term))) return null;
      const score = (title === normalizedQuery ? 12 : 0)
        + (title.includes(normalizedQuery) ? 6 : 0)
        + terms.reduce((sum, term) => sum + (title.includes(term) ? 2 : 0), 0);
      return { page, score };
    })
    .filter((result): result is { page: SitePage; score: number } => result !== null)
    .sort((a, b) => b.score - a.score || a.page.title.localeCompare(b.page.title))
    .map(result => result.page);
}
