import { discountedPrice, formatPrice } from "@/lib/format";

// Selected offer price with discount strike-through when present.
const Price = ({ price = 0, discount = 0 }) => {
  const finalPrice = discountedPrice(price, discount);
  if (!price) return <p className="text-sm font-bold text-slate-500">قیمت ثبت نشده است</p>;
  return (
    <div className="flex items-end justify-between gap-2">
      {discount > 0 ? (
        <span className="text-xs text-slate-400 line-through">{formatPrice(price)}</span>
      ) : (
        <span className="text-xs text-slate-400">قیمت فروشنده</span>
      )}
      <p className="flex items-center gap-1 text-xl font-black text-slate-800">
        {formatPrice(finalPrice)}
        <span className="text-xs font-normal text-slate-500">تومان</span>
      </p>
    </div>
  );
};

export default Price;
