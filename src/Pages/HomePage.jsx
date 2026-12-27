import { useMemo } from "react";
import { useSearchParams } from "react-router";
import BestSelling from "@/Components/Templates/Home/Best-Selling";
import BrandsStrip from "@/Components/Templates/Home/BrandsStrip";
import { CategoryTiles, PopularCategories } from "@/Components/Templates/Home/Categories";
import FaqSection from "@/Components/Templates/Home/FaqSection";
import FilteredResults from "@/Components/Templates/Home/FilteredResults";
import HeroSection from "@/Components/Templates/Home/Hero-Section";
import LatestProducts from "@/Components/Templates/Home/Latest-Products";
import OfferProducts from "@/Components/Templates/Home/Offer-Product";
import TrustBar from "@/Components/Templates/Home/TrustBar";
import useCategories from "@/lib/Hooks/useCategories";
import useProducts from "@/lib/Hooks/useProducts";

// Titles for the sorted listing views linked from rail "view all" pills.
const SORT_TITLES = {
  newest: "جدیدترین محصولات",
  discount: "پیشنهادهای شگفت‌انگیز",
  bestselling: "پرفروش‌ترین‌ها",
};

// Find a category or sub-category node by id in the loaded tree.
const findCategory = (categories, id) => {
  for (const category of categories) {
    if (category.id === id) return category;
    const sub = category.subCategories?.find((entry) => entry.id === id);
    if (sub) return sub;
  }
  return null;
};

// Home: hero, categories, rails, trust, brands, FAQ; ?category/?q filters it.
const HomePage = () => {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get("category") ?? searchParams.get("subCategory");
  const query = searchParams.get("q")?.trim() ?? "";
  const sort = searchParams.get("sort") ?? "";
  const isFiltered = Boolean(categoryId || query || sort);

  const { categories } = useCategories();
  const catalog = useProducts({ limit: 50 });
  const filtered = useProducts(
    {
      limit: 50,
      ...(categoryId ? { category: categoryId } : {}),
      ...(query ? { q: query } : {}),
      ...(sort ? { sort } : {}),
    },
    { enabled: isFiltered },
  );

  // Rails derive from the one catalog fetch: amazing, newest, best-selling.
  const rails = useMemo(() => {
    const byDiscount = [...catalog.products].sort((a, b) => b.discount - a.discount);
    return {
      amazing: catalog.products.filter((p) => p.amazing),
      offers: byDiscount.filter((p) => p.discount > 0).slice(0, 10),
      newest: [...catalog.products]
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
        .slice(0, 10),
      best: [...catalog.products].sort((a, b) => b.salesCount - a.salesCount).slice(0, 10),
    };
  }, [catalog.products]);

  const railState = { isLoading: catalog.isLoading, error: catalog.error, onRetry: catalog.reload };
  const activeCategory = categoryId ? findCategory(categories, categoryId) : null;
  const filterTitle = query
    ? `نتایج جستجو برای «${query}»`
    : activeCategory
      ? `محصولات ${activeCategory.title}`
      : (SORT_TITLES[sort] ?? "محصولات شاپینو");

  return (
    <main className="pb-4">
      {isFiltered ? (
        <>
          <CategoryTiles categories={categories} activeId={categoryId} />
          <FilteredResults
            title={filterTitle}
            products={filtered.products}
            isLoading={filtered.isLoading}
            error={filtered.error}
            onRetry={filtered.reload}
          />
        </>
      ) : (
        <>
          <HeroSection amazingProducts={rails.amazing} isLoading={catalog.isLoading} />
          <CategoryTiles categories={categories} />
          <OfferProducts products={rails.offers} {...railState} />
          <TrustBar />
          <LatestProducts products={rails.newest} {...railState} />
          <PopularCategories categories={categories} products={catalog.products} />
          <BestSelling products={rails.best} {...railState} />
          <BrandsStrip />
        </>
      )}
      <FaqSection />
    </main>
  );
};

export default HomePage;
