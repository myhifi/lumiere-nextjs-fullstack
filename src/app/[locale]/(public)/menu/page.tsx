import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { TableDetector } from "@/components/menu/TableDetector";
import { prisma } from "@/lib/prisma";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { CategoryFilter } from "@/components/menu/CategoryFilter";
import { MenuSearch } from "@/components/menu/MenuSearch";
import { ResetMenuFilters } from "@/components/menu/ResetMenuFilters";
import { getLocalizedName } from "@/lib/utils/locale";
import { matchesSearch } from "@/lib/utils/search";

export const dynamic = "force-dynamic";

type MenuPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; q?: string }>;
};

// ═══════════════════════════════════════════════════
// 🌐 Dynamic metadata per locale
// ═══════════════════════════════════════════════════
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Menu" });

  return {
    title: t("title"),
    description: t("metaDescription"),
    openGraph: {
      title: `${t("title")} | Lumière`,
      description: t("metaDescription"),
      type: "website",
    },
  };
}

// ═══════════════════════════════════════════════════
// 🍽️ Menu Page
// ═══════════════════════════════════════════════════
export default async function MenuPage({
  params,
  searchParams,
}: MenuPageProps) {
  const { locale } = await params;
  const { category, q } = await searchParams;
  const t = await getTranslations("Menu");

  const searchQuery = q?.trim() ?? "";

  // Fetch categories + items in parallel
  const [categoriesRaw, itemsRaw] = await Promise.all([
    prisma.category.findMany({
      orderBy: { displayOrder: "asc" },
      select: { id: true, name: true, nameEn: true, slug: true },
    }),
    prisma.menuItem.findMany({
      where: {
        isAvailable: true,
        ...(category && { category: { slug: category } }),
      },
      orderBy: [{ isFeatured: "desc" }, { name: "asc" }],
      include: {
        category: { select: { name: true, nameEn: true, slug: true } },
      },
    }),
  ]);

  // Bilingual search across Arabic + English fields
  const filteredItemsRaw = searchQuery
    ? itemsRaw.filter((item) => matchesSearch(item, searchQuery))
    : itemsRaw;

  // Translate category names to the current locale
  const categories = categoriesRaw.map((cat) => ({
    id: cat.id,
    name: getLocalizedName(cat.name, cat.nameEn, locale),
    slug: cat.slug,
  }));

  const items = filteredItemsRaw.map((item) => ({
    ...item,
    displayName: getLocalizedName(item.name, item.nameEn, locale),
    displayDescription: item.description
      ? getLocalizedName(item.description, item.descriptionEn, locale)
      : null,
    category: {
      ...item.category,
      displayName: getLocalizedName(
        item.category.name,
        item.category.nameEn,
        locale
      ),
    },
  }));

  const hasActiveFilters = Boolean(searchQuery || category);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <TableDetector />
      <div className="text-center mb-12">
        <span className="text-accent text-sm font-medium tracking-widest">
          {t("kicker")}
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
          {t("title")}
        </h1>
        <p className="text-muted max-w-xl mx-auto">{t("subtitle")}</p>
      </div>

      {/* Bilingual search bar */}
      <MenuSearch
        placeholder={t("searchPlaceholder")}
        ariaLabel={t("searchAriaLabel")}
        clearLabel={t("clearSearch")}
      />

      {/* Filter buttons */}
      <CategoryFilter categories={categories} allLabel={t("all")} />

      {/* Items grid */}
      {items.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted mb-4">
            {hasActiveFilters ? t("noResults") : t("empty")}
          </p>
          {hasActiveFilters && <ResetMenuFilters label={t("clearFilters")} />}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <MenuItemCard key={item.id} item={item} priority={index < 3} />
          ))}
        </div>
      )}
    </div>
  );
}