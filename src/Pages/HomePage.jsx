import { Suspense, lazy, useMemo } from "react";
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

// Below-the-fold sections load lazily to keep the first paint light.
const PromoBanners = lazy(() => import("@/Components/Templates/Home/PromoBanners"));
const MagazineSection = lazy(() => import("@/Components/Templates/Home/MagazineSection"));

// Titles for the sorted listing views linked from rail "view all" pills.
const SORT_TITLES = {
  newest: "جدیدترین محصولات",
  discount: "پیشنهادهای شگفت‌انگیز",
  bestselling: "پرفروش‌ترین‌ها",
};

// Find a category node by id at any tree level (root, sub or leaf).
const findCategory = (categories, id) => {
  for (const category of categories) {
    if (category.id === id) return category;
    const found = findCategory(category.subCategories ?? [], id);
    if (found) return found;
  }
  return null;
};

// Home: hero, categories, promo rail, best sellers, brands, magazine, FAQ.
const HomePage = () => {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get("category") ?? searchParams.get("subCategory");
  const query = searchParams.get("q")?.trim() ?? "";
  const sort = searchParams.get("sort") ?? "";
  const isFiltered = Boolean(categoryId || query || sort);

  const { categories } = useCategories();
  const catalog = useProducts({ limit: 100 });
  const filtered = useProducts(
    {
      limit: 100,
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
      best: [...catalog.products].sort((a, b) => b.salesCount - a.salesCount).slice(0, 6),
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
          <CategoryTiles categories={categories} products={catalog.products} activeId={categoryId} />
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
          <CategoryTiles categories={categories} products={catalog.products} />
          <OfferProducts products={rails.offers} {...railState} />
          <TrustBar />
          <BestSelling products={rails.best} {...railState} />
          <PopularCategories categories={categories} products={catalog.products} />
          <LatestProducts products={rails.newest} {...railState} />
          <Suspense fallback={null}>
            <PromoBanners />
          </Suspense>
          <BrandsStrip products={catalog.products} />
          <Suspense fallback={null}>
            <MagazineSection />
          </Suspense>
        </>
      )}
      <FaqSection />
    </main>
  );
};

export default HomePage;
