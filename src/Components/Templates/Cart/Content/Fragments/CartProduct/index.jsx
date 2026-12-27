import { HiTrash } from "react-icons/hi2";
import ProductImage from "@/Components/Common/ProductImage";
import { discountedPrice, formatPrice } from "@/lib/format";
import Entity from "./Elements/Entity";
import Title from "./Elements/Title";
import Variants from "./Elements/Variants";

// One cart line: image, title, seller, quantity stepper, and line total.
const CartProduct = ({ item, onQuantityChange, onRemove }) => {
  const unitPrice = discountedPrice(item.price, item.discount);
  return (
    <article className="space-y-4 rounded-2xl border border-sky-100 bg-white p-4 shadow-sm shadow-sky-50 sm:p-5">
      <div className="flex items-start gap-4">
        <div className="size-24 shrink-0 overflow-hidden rounded-xl bg-sky-50 sm:size-28">
          <ProductImage src={item.image} alt={item.name} className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0 flex-1 space-y-2.5">
          <Title text={item.name} productId={item.productId} />
          <Variants sellerName={item.sellerName} stock={item.stock} />
          {item.discount > 0 ? (
            <span className="inline-block rounded-full bg-blue-600 px-2 py-0.5 text-[11px] font-bold text-white">
              تخفیف اعمال شده
            </span>
          ) : null}
        </div>
        <button
          type="button"
          aria-label={`حذف ${item.name} از سبد خرید`}
          onClick={() => onRemove(item)}
          className="flex size-9 shrink-0 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50"
        >
          <HiTrash className="text-lg" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-100 bg-sky-50/60 px-4 py-3">
        <Entity
          count={item.quantity}
          stock={item.stock}
          onCountChange={(quantity) => onQuantityChange(item, quantity)}
        />
        <p className="flex items-center gap-1 text-lg font-black text-slate-800">
          {formatPrice(unitPrice * item.quantity)}
          <span className="text-xs font-normal text-slate-500">تومان</span>
        </p>
      </div>
    </article>
  );
};

export default CartProduct;
