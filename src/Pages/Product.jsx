import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "sonner";
import { ProductPageSkeleton } from "@/Components/Common/Skeleton";
import ProductComments from "@/Components/Templates/Product/Content/Comments";
import Description from "@/Components/Templates/Product/Content/Description";
import HeroDetails from "@/Components/Templates/Product/Content/HeroDetails";
import RelatedProducts from "@/Components/Templates/Product/Content/RelatedProducts";
import Sidebar from "@/Components/Templates/Product/Sidebar";
import useComments from "@/lib/Hooks/useComments";
import useProduct from "@/lib/Hooks/useProduct";
import { addGuestCartItem, readGuestCart, writeGuestCart } from "@/lib/cartStorage";

// Product page: API details, gallery, offers sidebar, comments, related rail.
const ProductPage = () => {
  const { productID } = useParams();
  const navigate = useNavigate();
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

  // Guest add-to-cart persists locally; the cart phase merges it on login.
  const handleAddToCart = (offer) => {
    if (!product || !offer?.sellerId) return;
    const items = addGuestCartItem(readGuestCart(), {
      productId: product.id,
      sellerId: offer.sellerId,
      quantity: 1,
      snapshot: {
        name: product.name,
        image: product.image,
        price: offer.price,
        discount: product.discount,
        stock: offer.stock,
        sellerName: offer.sellerName,
      },
    });
    writeGuestCart(items);
    toast.success("به سبد خرید اضافه شد", {
      action: { label: "مشاهده سبد", onClick: () => navigate("/cart") },
    });
  };

  if (isLoading) return <ProductPageSkeleton />;

  if (error || !product) {
    const notFound = error?.status === 404;
    return (
      <main className="container my-16">
        <div className="mx-auto max-w-md space-y-4 rounded-2xl border border-sky-100 bg-white p-8 text-center shadow-sm shadow-sky-50">
          <h1 className="text-lg font-black text-slate-800">
            {notFound ? "محصول یافت نشد" : "دریافت محصول ناموفق بود"}
          </h1>
          <p className="text-sm leading-7 text-slate-500">
            {notFound
              ? "این محصول وجود ندارد یا حذف شده است."
              : "ارتباط با سرور برقرار نشد؛ دوباره تلاش کنید."}
          </p>
          <div className="flex justify-center gap-3">
            {!notFound ? (
              <button
                type="button"
                onClick={reload}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
              >
                تلاش دوباره
              </button>
            ) : null}
            <Link
              to="/"
              className="rounded-xl border border-sky-200 px-5 py-2.5 text-sm font-bold text-blue-600 hover:bg-sky-50"
            >
              بازگشت به خانه
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="product-content" className="container my-10 grid grid-cols-1 gap-5 lg:grid-cols-8">
      <div className="space-y-5 lg:col-span-6">
        <HeroDetails product={product} />
        <Description description={product.description} />
        <RelatedProducts products={related} />
        <ProductComments product={product} commentsState={commentsState} />
      </div>
      <div className="lg:col-span-2">
        <Sidebar
          product={product}
          selectedSellerId={selectedSellerId}
          onSelectSeller={setSelectedSellerId}
          onAddToCart={handleAddToCart}
        />
      </div>
    </main>
  );
};

export default ProductPage;
