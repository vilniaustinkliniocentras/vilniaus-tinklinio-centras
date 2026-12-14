import { christmasGirlsTournament2026 } from "@/lib/news/christmas-girls-tournament-2026";
import type { NewsArticle } from "@/lib/news/types";

export const newsArticles: NewsArticle[] = [christmasGirlsTournament2026];

export function getNewsArticleBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((article) => article.slug === slug);
}

export function getLatestNews(limit = 5): NewsArticle[] {
  return [...newsArticles]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export { christmasGirlsTournament2026 };