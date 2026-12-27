import { useSearchParams } from "react-router";
import BestSelling from "@/Components/Templates/Home/Best-Selling";
import HeroSection from "@/Components/Templates/Home/Hero-Section";
import LatestProducts from "@/Components/Templates/Home/Latest-Products";
import OfferProducts from "@/Components/Templates/Home/Offer-Product";
import SEOSection from "@/Components/Templates/Home/SEO";
import useProducts from "@/lib/Hooks/useProducts";

// Home page: one products fetch feeds hero and every rail; ?subCategory filters it.
const HomePage = () => {
  const [searchParams] = useSearchParams();
  const subCategory = searchParams.get("subCategory");
  const { products, isLoading, error, reload } = useProducts({
    page: 1,
    limit: 20,
    ...(subCategory ? { subCategory } : {}),
  });
  const railProps = { products, isLoading, error, onRetry: reload };

  return (
    <main>
      <HeroSection products={products} isLoading={isLoading} />
      <LatestProducts {...railProps} />
      <OfferProducts {...railProps} />
      <BestSelling {...railProps} />
      <SEOSection />
    </main>
  );
};

export default HomePage;
