import { siteConfig } from "@/lib/constants";
import type { NewsArticle } from "@/lib/news/types";

function toIsoDate(date: string): string {
  return `${date}T12:00:00+02:00`;
}

export function NewsArticleJsonLd({ article }: { article: NewsArticle }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.description,
    datePublished: toIsoDate(article.publishedAt),
    dateModified: toIsoDate(article.publishedAt),
    image: [`${siteConfig.url}${article.openGraphImage}`],
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/images/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}${article.href}`,
    },
    keywords: article.keywords.join(", "),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}