// src/lib/utils/search.ts
// ═══════════════════════════════════════════════════
// 🔎 Bilingual search helper (Arabic + English)
// ═══════════════════════════════════════════════════

type SearchableMenuItem = {
  name: string;
  nameEn?: string | null;
  description?: string | null;
  descriptionEn?: string | null;
};

/**
 * Normalizes Arabic + Latin text for forgiving search:
 * - lowercases Latin
 * - removes Arabic diacritics and tatweel
 * - normalizes alef variants (أ إ آ ٱ → ا)
 * - normalizes ta marbuta (ة → ه) and alef maqsura (ى → ي)
 * - collapses whitespace
 */
export function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // diacritics + tatweel
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Matches a menu item against a bilingual query.
 * Searches Arabic name/description AND English name/description
 * regardless of the active locale.
 */
export function matchesSearch(
  item: SearchableMenuItem,
  query: string
): boolean {
  const needle = normalizeSearchText(query);
  if (!needle) return true;

  const haystack = normalizeSearchText(
    [
      item.name,
      item.nameEn,
      item.description,
      item.descriptionEn,
    ]
      .filter(Boolean)
      .join(" ")
  );

  return haystack.includes(needle);
}