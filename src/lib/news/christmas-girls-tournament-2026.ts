import type { NewsArticle } from "@/lib/news/types";
import {
  getTournamentGalleryPhotos,
  getTournamentPhoto,
  TOURNAMENT_HERO_PHOTO_NUMBER,
  TOURNAMENT_PHOTO_CREDIT,
} from "@/lib/news/tournament-images";

const slug = "kaledinis-merginu-turnyras-2026";
const href = `/naujienos/${slug}`;

const gallery = getTournamentGalleryPhotos();

const heroImage = getTournamentPhoto(TOURNAMENT_HERO_PHOTO_NUMBER);

export const christmasGirlsTournament2026: NewsArticle = {
  slug,
  href,
  title: "VTC kalėdinis merginų tinklinio turnyras!",
  shortTitle: "VTC kalėdinis merginų tinklinio turnyras!",
  description:
    "2026 m. gruodžio 12 d. Savanorių sporto arenoje šešios komandos rungėsi VTC kalėdiniame merginų turnyre. VTC 1 užėmė 4-ąją, VTC 2 – 5-ąją vietą – puikus mūsų merginų debiutas varžybose.",
  publishedAt: "2026-12-14",
  eventDate: "2026-12-12",
  heroImage,
  openGraphImage: heroImage.src,
  photoCredit: TOURNAMENT_PHOTO_CREDIT,
  keywords: [
    "Vilniaus tinklinio centras",
    "VTC kalėdinis turnyras",
    "mergų tinklinis",
    "tinklinis Vilniuje",
    "Savanorių sporto arena",
    "Sostinės tauras",
  ],
  paragraphs: [
    "Gruodžio 12 d. Savanorių sporto arenoje vyko VTC kalėdinis merginų tinklinio turnyras, kuriame dalyvavo šešios komandos: VTC 1, VTC 2, trys „Sostinės tauro“ komandos (treneriai Asta, Audrius ir Diana) bei Fabijoniškių gimnazijos komanda.",
    "Mūsų klubo merginoms tai buvo pirmoji varžybinė patirtis, tačiau jų pasirodymu galime drąsiai didžiuotis! Merginos demonstravo ryžtą, komandinę dvasią ir norą tobulėti. VTC 1 komanda iškovojo 4-ąją vietą, o VTC 2 komanda užėmė 5-ąją vietą. Prizininkų trejetą šį kartą sudarė daugiau varžybinės patirties turinčios komandos.",
    "Džiaugiamės mūsų merginų debiutu ir tikime, kad ši patirtis suteiks dar daugiau motyvacijos treniruotis, tobulėti bei siekti naujų pergalių!",
    "Dėkojame visoms komandoms ir jų treneriams už dalyvavimą, gražias kovas bei sportišką kalėdinę atmosferą.",
    "Iki pasimatymo kituose turnyruose!",
  ],
  results: [
    { place: "1", team: "„Sostinės tauras“ (tr. Diana)" },
    { place: "2", team: "Fabijoniškių gimnazija" },
    { place: "3", team: "„Sostinės tauras“ (tr. Asta)" },
    {
      place: "4",
      team: "VTC 1",
      note: "Vilniaus tinklinio centras",
      isVtcTeam: true,
    },
    {
      place: "5",
      team: "VTC 2",
      note: "Vilniaus tinklinio centras",
      isVtcTeam: true,
    },
    { place: "6", team: "„Sostinės tauras“ (tr. Audrius)" },
  ],
  gallery,
};