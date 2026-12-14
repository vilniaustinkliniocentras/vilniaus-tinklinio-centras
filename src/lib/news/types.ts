export type NewsPhoto = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type TournamentResultRow = {
  place: string;
  team: string;
  note?: string;
  isVtcTeam?: boolean;
};

export type NewsArticle = {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  description: string;
  publishedAt: string;
  eventDate: string;
  heroImage: NewsPhoto;
  openGraphImage: string;
  paragraphs: string[];
  results: TournamentResultRow[];
  gallery: NewsPhoto[];
  photoCredit: string;
  keywords: string[];
};