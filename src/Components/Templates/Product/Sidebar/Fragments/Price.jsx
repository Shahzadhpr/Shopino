import { discountedPrice, formatPrice } from "@/lib/format";

// Selected offer price with discount strike-through when present.
const Price = ({ price = 0, discount = 0 }) => {
  const finalPrice = discountedPrice(price, discount);
  if (!price) return <p className="text-sm font-semibold text-muted">قیمت ثبت نشده است</p>;
  return (
    <div className="flex items-end justify-between gap-2">
      {discount > 0 ? (
        <span className="text-xs text-muted line-through">{formatPrice(price)}</span>
      ) : (
        <span className="text-xs text-muted">قیمت فروشنده</span>
      )}
      <p className="flex items-center gap-1 text-xl font-bold text-ink">
        {formatPrice(finalPrice)}
        <span className="text-xs font-medium text-muted">تومان</span>
      </p>
    </div>
  );
};

export default Price;
