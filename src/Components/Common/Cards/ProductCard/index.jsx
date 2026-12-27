import { Link } from "react-router";
import { FaStar } from "react-icons/fa";
import ProductImage from "@/Components/Common/ProductImage";
import { formatPrice, toFa } from "@/lib/format";

// Reusable product card fed by a normalized API product.
const ProductCard = ({ product }) => {
  if (!product) return null;
  const discounted =
    product.discount > 0 ? Math.round(product.price * (1 - product.discount / 100)) : product.price;

  return (
    <article className="group relative flex h-full w-full flex-col gap-3 rounded-2xl border border-sky-100 bg-white p-3 transition duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-100">
      <Link to={`/product/${product.id}`} className="absolute inset-0 z-10 rounded-2xl" aria-label={product.name} />
      <header className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-sky-50">
        <ProductImage src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
        {product.discount > 0 ? (
          <span className="absolute top-2 right-2 rounded-full bg-blue-600 px-2 py-0.5 text-xs font-bold text-white">
            {toFa(product.discount)}٪ تخفیف
          </span>
        ) : null}
        {product.stock <= 0 ? (
          <span className="absolute bottom-2 right-2 rounded-full bg-slate-700/90 px-2 py-0.5 text-xs text-white">ناموجود</span>
        ) : null}
      </header>
      <main className="space-y-1">
        <p className="line-clamp-2 min-h-10 text-sm font-bold text-slate-700">{product.name}</p>
        <p className="flex items-center gap-1 text-xs text-slate-400">
          <FaStar className="text-amber-400" aria-hidden="true" />
          <span>{product.rating ? product.rating.toLocaleString("fa-IR") : "بدون امتیاز"}</span>
          {product.commentCount ? <span>({toFa(product.commentCount)} دیدگاه)</span> : null}
        </p>
      </main>
      <footer className="mt-auto flex items-end justify-between">
        {product.discount > 0 ? (
          <span className="text-xs text-slate-400 line-through">{formatPrice(product.price)}</span>
        ) : (
          <span />
        )}
        <p className="flex items-center gap-1 font-black text-slate-800">
          {product.price > 0 ? formatPrice(discounted) : "تماس بگیرید"}
          {product.price > 0 ? <span className="text-xs font-normal text-slate-500">تومان</span> : null}
        </p>
      </footer>
    </article>
  );
};

export default ProductCard;
