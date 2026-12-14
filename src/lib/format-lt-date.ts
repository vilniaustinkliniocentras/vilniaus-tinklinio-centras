const LT_MONTHS_GENITIVE = [
  "sausio",
  "vasario",
  "kovo",
  "balandžio",
  "gegužės",
  "birželio",
  "liepos",
  "rugpjūčio",
  "rugsėjo",
  "spalio",
  "lapkričio",
  "gruodžio",
] as const;

/** ISO date (YYYY-MM-DD) → „2026 m. gruodžio 14 d.“ */
export function formatLtDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  const monthIndex = Number(month) - 1;
  if (!year || monthIndex < 0 || monthIndex > 11 || !day) {
    return isoDate;
  }
  return `${year} m. ${LT_MONTHS_GENITIVE[monthIndex]} ${Number(day)} d.`;
}