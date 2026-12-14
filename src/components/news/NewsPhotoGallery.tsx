"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { NewsPhoto } from "@/lib/news/types";

type NewsPhotoGalleryProps = {
  photos: NewsPhoto[];
  photoCredit: string;
};

export function NewsPhotoGallery({ photos, photoCredit }: NewsPhotoGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setLightboxIndex(null), []);

  const goNext = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? null : (current + 1) % photos.length
    );
  }, [photos.length]);

  const goPrev = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? null : (current - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrev();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, close, goNext, goPrev]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    function onTouchStart(event: TouchEvent) {
      touchStartX.current = event.touches[0]?.clientX ?? null;
    }

    function onTouchEnd(event: TouchEvent) {
      const startX = touchStartX.current;
      const endX = event.changedTouches[0]?.clientX;
      touchStartX.current = null;
      if (startX === null || endX === undefined) return;
      const delta = endX - startX;
      if (Math.abs(delta) < 48) return;
      if (delta < 0) goNext();
      else goPrev();
    }

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [lightboxIndex, goNext, goPrev]);

  return (
    <>
      <div className="columns-1 gap-3 sm:columns-2 lg:columns-3 lg:gap-4">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className="group mb-3 block w-full overflow-hidden rounded-xl break-inside-avoid focus-visible:ring-2 focus-visible:ring-vtc-navy focus-visible:ring-offset-2 lg:mb-4"
            onClick={() => setLightboxIndex(index)}
            aria-label={`Atidaryti nuotrauką: ${photo.alt}`}
          >
            <div
              className="relative w-full overflow-hidden bg-vtc-gray-100"
              style={{
                aspectRatio:
                  photo.width && photo.height
                    ? `${photo.width} / ${photo.height}`
                    : "4 / 3",
              }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="lazy"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-gray-600">
        Nuotraukų autorius – {photoCredit}.
      </p>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex animate-fade-in items-center justify-center bg-black/92 p-3 pt-14 sm:p-4 sm:pt-4"
          role="dialog"
          aria-modal="true"
          aria-label="Nuotraukų peržiūra"
          onClick={close}
        >
          <button
            type="button"
            className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-4 sm:top-4"
            onClick={close}
            aria-label="Uždaryti"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            type="button"
            className="absolute left-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Ankstesnė nuotrauka"
          >
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            type="button"
            className="absolute right-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Kita nuotrauka"
          >
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div
            className="relative flex max-h-[min(85vh,900px)] w-full max-w-5xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative mx-auto w-full max-h-[min(85vh,900px)] flex-1 overflow-hidden rounded-xl bg-black/40"
              style={{
                aspectRatio:
                  photos[lightboxIndex].width && photos[lightboxIndex].height
                    ? `${photos[lightboxIndex].width} / ${photos[lightboxIndex].height}`
                    : "4 / 3",
              }}
            >
              <Image
                src={photos[lightboxIndex].src}
                alt={photos[lightboxIndex].alt}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>
            <p className="mt-3 text-center text-sm text-white/80">
              {photos[lightboxIndex].alt}
              <span className="mt-1 block text-white/60">
                {lightboxIndex + 1} / {photos.length}
              </span>
            </p>
          </div>
        </div>
      )}
    </>
  );
}