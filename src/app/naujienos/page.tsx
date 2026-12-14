import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getLatestNews } from "@/lib/news";
import { formatLtDate } from "@/lib/format-lt-date";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Naujienos",
  description:
    "Vilniaus tinklinio centro naujienos: turnyrai, renginiai ir klubo akimirkos.",
  path: "/naujienos",
});

export default function NaujienosPage() {
  const articles = getLatestNews();

  return (
    <div className="section-padding bg-vtc-gray-50">
      <div className="container-narrow">
        <h1 className="font-display text-3xl font-bold text-gray-900 sm:text-4xl">Naujienos</h1>
        <p className="mt-3 max-w-2xl text-lg text-gray-600">
          Informacija apie Vilniaus tinklinio centro renginius ir svarbiausias akimirkas.
        </p>

        <ul className="mt-10 space-y-6">
          {articles.map((article) => (
            <li key={article.slug}>
              <article className="overflow-hidden rounded-2xl border border-vtc-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="grid md:grid-cols-[minmax(0,280px)_1fr]">
                  <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[200px]">
                    <Image
                      src={article.heroImage.src}
                      alt={article.heroImage.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 280px"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-vtc-navy">
                      {formatLtDate(article.publishedAt)}
                    </p>
                    <h2 className="mt-2 text-xl font-bold text-gray-900 sm:text-2xl">
                      <Link
                        href={article.href}
                        className="transition-colors hover:text-vtc-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vtc-navy"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-gray-600">{article.description}</p>
                    <Link
                      href={article.href}
                      className="mt-4 inline-flex min-h-11 items-center self-start font-semibold text-vtc-navy hover:text-vtc-navy-dark"
                    >
                      Skaityti daugiau →
                    </Link>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}