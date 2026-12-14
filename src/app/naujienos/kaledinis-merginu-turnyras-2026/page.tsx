import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NewsArticleJsonLd } from "@/components/news/NewsArticleJsonLd";
import { NewsPhotoGallery } from "@/components/news/NewsPhotoGallery";
import { TournamentResultsTable } from "@/components/news/TournamentResultsTable";
import { christmasGirlsTournament2026 } from "@/lib/news";
import { formatLtDate } from "@/lib/format-lt-date";
import { createPageMetadata } from "@/lib/seo/metadata";

const article = christmasGirlsTournament2026;

export const metadata: Metadata = {
  ...createPageMetadata({
    title: article.title,
    description: article.description,
    path: article.href,
    openGraphTitle: article.title,
    openGraphDescription: article.description,
    openGraphImage: {
      url: article.openGraphImage,
      alt: article.heroImage.alt,
    },
  }),
  keywords: article.keywords,
};

export default function ChristmasGirlsTournament2026Page() {
  return (
    <>
      <NewsArticleJsonLd article={article} />

      <article className="bg-white">
        <div className="section-padding !pt-10 pb-0 sm:!pt-12 lg:!pt-14">
          <div className="container-narrow">
            <Link
              href="/naujienos"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-vtc-navy transition-colors hover:text-vtc-navy-dark"
            >
              <span aria-hidden="true">←</span>
              Visos naujienos
            </Link>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-vtc-navy">
              Publikuota {formatLtDate(article.publishedAt)}
            </p>
            <h1 className="mt-3 font-display text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>
            <p className="mt-4 text-base text-gray-500">
              Turnyro data: {formatLtDate(article.eventDate)}
            </p>
          </div>
        </div>

        <div className="section-padding pt-8 pb-0">
          <div className="container-narrow">
            <div
              className="relative w-full overflow-hidden rounded-2xl bg-vtc-gray-100 shadow-lg shadow-vtc-navy/10"
              style={{
                aspectRatio:
                  article.heroImage.width && article.heroImage.height
                    ? `${article.heroImage.width} / ${article.heroImage.height}`
                    : "16 / 9",
              }}
            >
              <Image
                src={article.heroImage.src}
                alt={article.heroImage.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 1024px"
                priority
              />
            </div>
          </div>
        </div>

        <div className="section-padding">
          <div className="container-narrow mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-gray-700">
            {article.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="section-padding bg-vtc-gray-50 pt-0">
          <div className="container-narrow max-w-3xl">
            <TournamentResultsTable
              rows={article.results}
              caption="Galutinė turnyro rikiuotė"
            />
          </div>
        </div>

        <div className="section-padding">
          <div className="container-narrow">
            <h2 className="font-display text-2xl font-bold text-gray-900 sm:text-3xl">
              Renginio nuotraukos
            </h2>
            <p className="mt-3 max-w-2xl text-gray-600">
              Paspauskite nuotrauką, kad atidarytumėte didesnę peržiūrą ir naršykite tarp
              akimirkų (mobiliajame – perbraukite kairėn ar dešinėn).
            </p>
            <div className="mt-8">
              <NewsPhotoGallery photos={article.gallery} photoCredit={article.photoCredit} />
            </div>
          </div>
        </div>
      </article>
    </>
  );
}