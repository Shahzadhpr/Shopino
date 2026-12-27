import { TbTrash } from "react-icons/tb";
import ProductImage from "@/Components/Common/ProductImage";
import { discountedPrice, formatPrice, toFa } from "@/lib/format";
import Entity from "./Elements/Entity";
import Title from "./Elements/Title";
import Variants from "./Elements/Variants";

// One cart line: image, title, seller, quantity stepper, and line total.
const CartProduct = ({ item, onQuantityChange, onRemove }) => {
  const unitPrice = discountedPrice(item.price, item.discount);
  return (
    <article className="space-y-4 rounded-3xl border border-line bg-surface p-4 shadow-soft sm:p-5">
      <div className="flex items-start gap-4">
        <div className="size-24 shrink-0 overflow-hidden rounded-3xl bg-brand-50 sm:size-28">
          <ProductImage src={item.image} alt={item.name} width={224} height={224} className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0 flex-1 space-y-2.5">
          <Title text={item.name} productId={item.productId} />
          <Variants sellerName={item.sellerName} stock={item.stock} />
          <div className="flex flex-wrap items-center gap-2">
            {item.discount > 0 ? (
              <span className="rounded-full bg-accent-500 px-2.5 py-0.5 text-[11px] font-bold text-white">
                {toFa(item.discount)}٪ تخفیف
              </span>
            ) : null}
            <span className="text-xs font-medium text-muted">
              قیمت واحد: {formatPrice(unitPrice)} تومان
              {item.discount > 0 ? (
                <span className="mr-1.5 line-through">{formatPrice(item.price)}</span>
              ) : null}
            </span>
          </div>
        </div>
        <button
          type="button"
          aria-label={`حذف ${item.name} از سبد خرید`}
          onClick={() => onRemove(item)}
          className="flex size-9 shrink-0 items-center justify-center rounded-full text-accent-500 transition-colors hover:bg-accent-50"
        >
          <TbTrash className="text-lg" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-canvas px-4 py-3">
        <Entity
          count={item.quantity}
          stock={item.stock}
          onCountChange={(quantity) => onQuantityChange(item, quantity)}
        />
        <p className="flex items-center gap-1 text-lg font-bold text-ink">
          {formatPrice(unitPrice * item.quantity)}
          <span className="text-xs font-medium text-muted">تومان</span>
        </p>
      </div>
    </article>
  );
};

export default CartProduct;
