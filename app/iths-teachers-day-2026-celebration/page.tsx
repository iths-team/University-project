import type { Metadata } from "next";
import { NewsArticle } from "@/components/news-article";
import articles from "@/lib/news-articles.json";

export const metadata: Metadata = {
  title: articles.teachersDay.title,
  alternates: { canonical: "https://ithsedu.in/iths-teachers-day-2026-celebration" },
  description: "ITHS celebrated Teachers’ Day on 3 September 2026 with a student-organised programme of performances, a quiz, games and faculty appreciation.",
  openGraph: {
    type: "article",
    url: "https://ithsedu.in/iths-teachers-day-2026-celebration",
    title: articles.teachersDay.title,
    description: "ITHS celebrated Teachers’ Day with a student-organised programme of performances, a quiz, games and faculty appreciation.",
    images: [{ url: "/images/notices/iths-teachers-day-2026-celebration.webp", alt: articles.teachersDay.title }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ITHScience",
    title: articles.teachersDay.title,
    description: "ITHS celebrated Teachers’ Day with a student-organised programme of performances, a quiz, games and faculty appreciation.",
    images: ["/images/notices/iths-teachers-day-2026-celebration.webp"],
  },
};

export default function TeachersDayPage() {
  return <NewsArticle article={articles.teachersDay} href="/iths-teachers-day-2026-celebration" image="/images/notices/iths-teachers-day-2026-celebration.webp" />;
}
