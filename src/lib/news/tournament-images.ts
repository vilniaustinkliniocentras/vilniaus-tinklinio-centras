import type { NewsPhoto } from "@/lib/news/types";
import {
  TOURNAMENT_GALLERY_ORDER,
  TOURNAMENT_HERO_PHOTO_NUMBER,
  TOURNAMENT_PHOTO_DIMENSIONS,
  TOURNAMENT_SOURCE_PHOTO_NUMBERS,
} from "@/lib/news/tournament-photo-manifest";

const TOURNAMENT_IMAGE_BASE =
  "/images/news/kaledinis-merginu-turnyras-2026";

export { TOURNAMENT_SOURCE_PHOTO_NUMBERS, TOURNAMENT_HERO_PHOTO_NUMBER };

export function tournamentPhotoPath(number: number): string {
  return `${TOURNAMENT_IMAGE_BASE}/nr-${number}.webp`;
}

export function tournamentPhotoAlt(number: number): string {
  return `VTC kalėdinis merginų tinklinio turnyras 2026 – nuotrauka Nr. ${number}`;
}

export function getTournamentGalleryOrder(): number[] {
  return [...TOURNAMENT_GALLERY_ORDER];
}

export function getTournamentPhoto(number: number): NewsPhoto {
  const dimensions = TOURNAMENT_PHOTO_DIMENSIONS[number];
  return {
    src: tournamentPhotoPath(number),
    alt: tournamentPhotoAlt(number),
    width: dimensions?.width,
    height: dimensions?.height,
  };
}

export function getTournamentGalleryPhotos(): NewsPhoto[] {
  return getTournamentGalleryOrder().map((number) => getTournamentPhoto(number));
}

export const TOURNAMENT_PHOTO_CREDIT = "Juras Zaliauskas";

export const TOURNAMENT_SOURCE_DIR =
  "public/images/news/kaledinis-merginu-turnyras-2026/source";

export const TOURNAMENT_OPTIMIZED_DIR =
  "public/images/news/kaledinis-merginu-turnyras-2026";