import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { TbChevronLeft, TbShoppingCartPlus } from "react-icons/tb";
import { ProductPageSkeleton } from "@/Components/Common/Skeleton";
import ProductComments from "@/Components/Templates/Product/Content/Comments";
import Description from "@/Components/Templates/Product/Content/Description";
import HeroDetails from "@/Components/Templates/Product/Content/HeroDetails";
import RelatedProducts from "@/Components/Templates/Product/Content/RelatedProducts";
import Sidebar from "@/Components/Templates/Product/Sidebar";
import useComments from "@/lib/Hooks/useComments";
import useProduct from "@/lib/Hooks/useProduct";
import { useCartContext } from "@/Context/useCartContext";
import { discountedPrice, formatPrice } from "@/lib/format";

// Product page on sample data: gallery, offers, comments and related rail.
const ProductPage = () => {
  const { productID } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCartContext();
  const { product, related, isLoading, error, reload } = useProduct(productID);
  const commentsState = useComments(productID);
  const [selectedSellerId, setSelectedSellerId] = useState(null);

  // Default to the cheapest in-stock offer once the product arrives.
  useEffect(() => {
    if (!product) return;
    const offers = [...product.sellers].sort((a, b) => a.price - b.price);
    const preferred = offers.find((offer) => offer.stock > 0) ?? offers[0];
    setSelectedSellerId(preferred?.sellerId ?? null);
  }, [product]);

  // Scroll to top and set the document title for each product.
  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (product?.name) document.title = `${product.name} | شاپینو`;
    return () => {
      document.title = "شاپینو";
    };
  }, [productID, product?.name]);

  // Add the selected offer (with quantity) to the local cart.
  const handleAddToCart = (offer, quantity = 1) => {
    if (product && offer) return addItem(product, offer, quantity);
    return false;
  };

  // Buy now: add to cart, then go straight to checkout.
  const handleBuyNow = (offer, quantity = 1) => {
    if (handleAddToCart(offer, quantity)) navigate("/cart");
  };

  if (isLoading) return <ProductPageSkeleton />;

  if (error || !product) {
    const notFound = error?.status === 404;
    return (
      <main className="container my-16">
        <div className="mx-auto max-w-md space-y-4 rounded-3xl border border-line bg-surface p-8 text-center shadow-soft">
          <h1 className="text-lg font-bold text-ink">
            {notFound ? "محصول یافت نشد" : "دریافت محصول ناموفق بود"}
          </h1>
          <p className="text-sm leading-7 text-muted">
            {notFound
              ? "این محصول وجود ندارد یا حذف شده است."
              : "دریافت اطلاعات محصول ممکن نشد؛ دوباره تلاش کنید."}
          </p>
          <div className="flex justify-center gap-3">
            {!notFound ? (
              <button
                type="button"
                onClick={reload}
                className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                تلاش دوباره
              </button>
            ) : null}
            <Link
              to="/"
              className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50"
            >
              بازگشت به خانه
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const selectedOffer =
    product.sellers.find((offer) => offer.sellerId === selectedSellerId) ??
    [...product.sellers].sort((a, b) => a.price - b.price)[0];

  return (
    <main id="product-content" className="container my-6 pb-24 lg:my-8 lg:pb-0">
      <nav aria-label="مسیر محصول" className="mb-4 flex flex-wrap items-center gap-1 text-xs font-medium text-muted">
        <Link to="/" className="rounded-full px-2 py-1 transition-colors hover:bg-brand-50 hover:text-brand-700">خانه</Link>
        {product.categoryTitle ? (
          <>
            <TbChevronLeft aria-hidden="true" />
            <Link
              to={`/products?category=${product.categoryId}`}
              className="rounded-full px-2 py-1 transition-colors hover:bg-brand-50 hover:text-brand-700"
            >
              {product.categoryTitle}
            </Link>
          </>
        ) : null}
        {product.subCategoryTitle ? (
          <>
            <TbChevronLeft aria-hidden="true" />
            <Link
              to={`/products?category=${product.subCategoryId}`}
              className="rounded-full px-2 py-1 transition-colors hover:bg-brand-50 hover:text-brand-700"
            >
              {product.subCategoryTitle}
            </Link>
          </>
        ) : null}
        <TbChevronLeft aria-hidden="true" />
        <span className="max-w-56 truncate px-2 py-1 font-semibold text-ink-soft" aria-current="page">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-8">
        <div className="min-w-0 space-y-5 lg:col-span-6">
          <HeroDetails product={product} />
          <Description product={product} />
          <ProductComments commentsState={commentsState} />
          <RelatedProducts products={related} />
        </div>
        <div className="min-w-0 lg:col-span-2">
          <Sidebar
            product={product}
            selectedSellerId={selectedSellerId}
            onSelectSeller={setSelectedSellerId}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
          />
        </div>
      </div>

      {/* Mobile sticky buy bar above the floating bottom navigation. */}
      {selectedOffer ? (
        <div className="fixed inset-x-4 bottom-20 z-40 flex items-center justify-between gap-3 rounded-full border border-line bg-white/95 py-2 pr-5 pl-2 shadow-pop backdrop-blur lg:hidden">
          <p className="flex items-center gap-1 text-sm font-bold text-ink">
            {formatPrice(discountedPrice(selectedOffer.price, product.discount))}
            <span className="text-[11px] font-medium text-muted">تومان</span>
          </p>
          <button
            type="button"
            disabled={selectedOffer.stock <= 0}
            onClick={() => handleAddToCart(selectedOffer, 1)}
            className="flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:bg-line disabled:text-muted"
          >
            <TbShoppingCartPlus className="text-lg" aria-hidden="true" />
            {selectedOffer.stock <= 0 ? "ناموجود" : "افزودن به سبد"}
          </button>
        </div>
      ) : null}
    </main>
  );
};

export default ProductPage;
