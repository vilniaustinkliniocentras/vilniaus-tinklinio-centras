import Image from "next/image";
import Link from "next/link";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { formatLtDate } from "@/lib/format-lt-date";
import { getLatestNews } from "@/lib/news";

export function NewsSection() {
  const articles = getLatestNews(3);
  if (articles.length === 0) return null;

  const featured = articles[0];

  return (
    <section
      id="naujienos"
      className="section-padding scroll-mt-24 bg-white"
      aria-labelledby="news-heading"
    >
      <div className="container-narrow">
        <AnimateIn>
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-vtc-navy">
              Naujienos
            </p>
            <h2
              id="news-heading"
              className="font-display text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl"
            >
              Klubo naujienos
            </h2>
            <p className="mt-5 text-lg text-gray-500">
              Turnyrai, renginiai ir svarbiausios Vilniaus tinklinio centro akimirkos.
            </p>
          </div>
        </AnimateIn>

        <AnimateIn delay={100}>
          <article className="overflow-hidden rounded-2xl border border-vtc-gray-200 bg-vtc-gray-50 shadow-sm">
            <div className="grid lg:grid-cols-2">
              <div
                className="relative min-h-[220px] w-full lg:min-h-[320px]"
                style={{
                  aspectRatio:
                    featured.heroImage.width && featured.heroImage.height
                      ? `${featured.heroImage.width} / ${featured.heroImage.height}`
                      : "16 / 10",
                }}
              >
                <Image
                  src={featured.heroImage.src}
                  alt={featured.heroImage.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-vtc-navy">
                  Publikuota {formatLtDate(featured.publishedAt)}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-gray-900 sm:text-3xl">
                  <Link
                    href={featured.href}
                    className="transition-colors hover:text-vtc-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vtc-navy focus-visible:ring-offset-2"
                  >
                    {featured.shortTitle}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Turnyras: {formatLtDate(featured.eventDate)}
                </p>
                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  {featured.description}
                </p>
                <Link
                  href={featured.href}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-vtc-navy transition-colors hover:text-vtc-navy-dark"
                >
                  Skaityti daugiau
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </article>
        </AnimateIn>
      </div>
    </section>
  );
}