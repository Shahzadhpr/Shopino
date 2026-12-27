import { Link } from "react-router";
import { TbShoppingCartPlus, TbStarFilled, TbBuildingStore } from "react-icons/tb";
import { useCartContext } from "@/Context/useCartContext";
import ProductImage from "@/Components/Common/ProductImage";
import { discountedPrice, formatPrice, toFa } from "@/lib/format";

// Redesigned product card: 20px radius, soft shadow, pill badges and CTA.
const ProductCard = ({ product }) => {
  const { addItem } = useCartContext();
  if (!product) return null;
  // Cheapest in-stock offer is what the card's add button puts in the cart.
  const offer = [...product.sellers]
    .filter((entry) => entry.stock > 0)
    .sort((a, b) => a.price - b.price)[0];
  const finalPrice = discountedPrice(product.price, product.discount);
  const sellerCount = product.sellers.length;

  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card">
      <Link to={`/product/${product.id}`} className="absolute inset-0 z-10" aria-label={product.name} />
      <header className="relative aspect-[4/3] w-full overflow-hidden bg-brand-50">
        <ProductImage
          src={product.image}
          alt={product.name}
          width={800}
          height={600}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.discount > 0 ? (
          <span className="absolute top-3 right-3 rounded-full bg-accent-500 px-2.5 py-1 text-xs font-black text-white shadow-soft">
            {toFa(product.discount)}٪ تخفیف
          </span>
        ) : null}
        {product.amazing ? (
          <span className="absolute top-3 left-3 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
            پیشنهاد شگفت‌انگیز
          </span>
        ) : null}
        {product.stock <= 0 ? (
          <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-xs font-bold text-white">ناموجود</span>
        ) : null}
      </header>

      <main className="flex flex-1 flex-col gap-2 p-4">
        {product.categoryTitle ? (
          <p className="text-[11px] font-bold text-brand-600">{product.categoryTitle}</p>
        ) : null}
        <p className="line-clamp-2 min-h-10 text-sm leading-6 font-bold text-ink">{product.name}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span className="flex items-center gap-1">
            <TbStarFilled className="text-amber-400" aria-hidden="true" />
            <span className="font-bold text-ink-soft">
              {product.rating ? product.rating.toLocaleString("fa-IR") : "بدون امتیاز"}
            </span>
            {product.commentCount ? <span>({toFa(product.commentCount)} دیدگاه)</span> : null}
          </span>
          {sellerCount > 1 ? (
            <span className="flex items-center gap-1">
              <TbBuildingStore aria-hidden="true" />
              از {toFa(sellerCount)} فروشنده
            </span>
          ) : null}
        </div>

        <footer className="mt-auto pt-2">
          <div className="flex items-end justify-between gap-2">
            {product.discount > 0 && product.price > 0 ? (
              <span className="text-xs text-muted line-through">{formatPrice(product.price)}</span>
            ) : (
              <span />
            )}
            <p className="flex items-center gap-1 text-base font-black text-ink">
              {product.price > 0 ? formatPrice(finalPrice) : "تماس بگیرید"}
              {product.price > 0 ? <span className="text-xs font-medium text-muted">تومان</span> : null}
            </p>
          </div>
          <button
            type="button"
            disabled={!offer}
            onClick={() => offer && addItem(product, offer, 1)}
            aria-label={offer ? `افزودن ${product.name} به سبد خرید` : "ناموجود"}
            className="relative z-20 mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-brand-600 text-sm font-bold text-white transition-colors hover:bg-brand-700 disabled:bg-line disabled:text-muted"
          >
            <TbShoppingCartPlus aria-hidden="true" className="text-lg" />
            {offer ? "افزودن به سبد" : "ناموجود"}
          </button>
        </footer>
      </main>
    </article>
  );
};

export default ProductCard;
