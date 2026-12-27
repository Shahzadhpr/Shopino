import { Suspense, lazy, useMemo } from "react";
import { Navigate, useSearchParams } from "react-router";
import BestSelling from "@/Components/Templates/Home/Best-Selling";
import BrandsStrip from "@/Components/Templates/Home/BrandsStrip";
import { CategoryTiles, PopularCategories } from "@/Components/Templates/Home/Categories";
import FaqSection from "@/Components/Templates/Home/FaqSection";
import HeroSection from "@/Components/Templates/Home/Hero-Section";
import LatestProducts from "@/Components/Templates/Home/Latest-Products";
import OfferProducts from "@/Components/Templates/Home/Offer-Product";
import TrustBar from "@/Components/Templates/Home/TrustBar";
import { BlockSkeleton } from "@/Components/Common/Skeleton";
import useCategories from "@/lib/Hooks/useCategories";
import useProducts from "@/lib/Hooks/useProducts";
import { filtersToParams, parseFilters } from "@/lib/productFilters";

// Below-the-fold sections load lazily to keep the first paint light.
const PromoBanners = lazy(() => import("@/Components/Templates/Home/PromoBanners"));
const MagazineSection = lazy(() => import("@/Components/Templates/Home/MagazineSection"));

// Old home listing links (/?category=, /?q=, /?sort=) now live on /products.
const LEGACY_KEYS = ["category", "subCategory", "q", "sort", "brand"];

// Home: hero, categories, promo rail, best sellers, brands, magazine, FAQ.
const HomePage = () => {
  const [searchParams] = useSearchParams();
  const { categories } = useCategories();
  const catalog = useProducts({ limit: 100 });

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

  if (LEGACY_KEYS.some((key) => searchParams.has(key))) {
    const target = filtersToParams(parseFilters(searchParams)).toString();
    return <Navigate to={`/products${target ? `?${target}` : ""}`} replace />;
  }

  const railState = { isLoading: catalog.isLoading, error: catalog.error, onRetry: catalog.reload };

  return (
    <main className="pb-4">
      <HeroSection amazingProducts={rails.amazing} isLoading={catalog.isLoading} />
      <CategoryTiles categories={categories} products={catalog.products} />
      <OfferProducts products={rails.offers} {...railState} />
      <TrustBar />
      <BestSelling products={rails.best} {...railState} />
      <PopularCategories categories={categories} products={catalog.products} />
      <LatestProducts products={rails.newest} {...railState} />
      <Suspense fallback={<div className="container py-6"><BlockSkeleton className="h-56" /></div>}>
        <PromoBanners />
      </Suspense>
      <BrandsStrip products={catalog.products} />
      <Suspense fallback={<div className="container py-6"><BlockSkeleton className="h-56" /></div>}>
        <MagazineSection />
      </Suspense>
      <FaqSection />
    </main>
  );
};

export default HomePage;
