import type { Metadata } from "next";
import Link from "next/link";
import { searchSitePages } from "@/lib/site-search";
import styles from "./search.module.css";

export const metadata: Metadata = {
  title: "Search ITHS",
  description: "Search courses, campuses, admissions and other pages on the ITHS website.",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = (params.q ?? "").trim().slice(0, 120);
  const results = query ? searchSitePages(query) : [];

  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.panel} aria-labelledby="search-title">
        <p className={styles.eyebrow}>ITHS WEBSITE</p>
        <h1 id="search-title">{query ? `Search results for “${query}”` : "Search ITHS"}</h1>
        <form className={styles.form} action="/search/" method="get" role="search">
          <label className={styles.srOnly} htmlFor="site-query">Search pages and programmes</label>
          <input id="site-query" type="search" name="q" defaultValue={query} placeholder="Courses, campuses, admissions…" />
          <button type="submit">Search</button>
        </form>
        {query ? (
          results.length ? (
            <>
              <p className={styles.summary}>{results.length} matching {results.length === 1 ? "page" : "pages"}</p>
              <ul className={styles.results}>
                {results.map(page => (
                  <li key={page.href}>
                    <Link href={page.href}>
                      <span><strong>{page.title}</strong>{page.description && <small>{page.description}</small>}</span>
                      <span className={styles.arrow} aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : <p className={styles.empty}>No matching pages found. Try a course, campus, department or research topic.</p>
        ) : (
          <div className={styles.popular}>
            <p className={styles.summary}>Popular pages</p>
            <div>
              <Link href="/academics/">Courses</Link>
              <Link href="/campuses/">Campuses</Link>
              <Link href="/admissions/">Admissions</Link>
              <Link href="/research/">Research</Link>
              <Link href="/faqs/">FAQs</Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
