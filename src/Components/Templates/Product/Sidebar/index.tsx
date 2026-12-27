import { FaCheck, FaStore } from "react-icons/fa6";
import { discountedPrice, formatPrice, toFa } from "@/lib/format";
import AddToCart from "./Fragments/AddToCart";
import Counseling from "./Fragments/Counseling";
import MiniProduct from "./Fragments/MiniProduct";
import NoticeDescription from "./Fragments/NoticeDescription";
import Price from "./Fragments/Price";

// Buy sidebar: multi-vendor offers, selected seller price/stock, add to cart.
const Sidebar = ({ product, selectedSellerId, onSelectSeller, onAddToCart }) => {
  const offers = [...product.sellers].sort((a, b) => a.price - b.price);
  const selected =
    offers.find((offer) => offer.sellerId === selectedSellerId) ?? offers[0] ?? null;

  return (
    <aside className="h-max space-y-4 rounded-2xl border border-sky-100 bg-white p-5 shadow-sm shadow-sky-50 lg:sticky lg:top-24">
      <MiniProduct product={product} />
      <NoticeDescription />

      {offers.length ? (
        <fieldset className="space-y-2">
          <legend className="mb-1 text-xs font-black text-slate-600">
            فروشنده‌ها ({toFa(offers.length)})
          </legend>
          {offers.map((offer) => {
            const isSelected = selected?.sellerId === offer.sellerId;
            const isOut = offer.stock <= 0;
            return (
              <label
                key={offer.offerId ?? offer.sellerId}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 transition ${
                  isSelected
                    ? "border-blue-600 bg-sky-50 ring-2 ring-blue-500/20"
                    : "border-sky-100 hover:border-sky-300"
                } ${isOut ? "opacity-55" : ""}`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="seller-offer"
                    value={offer.sellerId ?? ""}
                    checked={isSelected}
                    disabled={isOut}
                    onChange={() => onSelectSeller(offer.sellerId)}
                    className="accent-blue-600"
                  />
                  <span>
                    <span className="flex items-center gap-1.5 text-sm font-bold text-slate-700">
                      <FaStore className="text-sky-500" aria-hidden="true" />
                      {offer.sellerName}
                      {isSelected ? <FaCheck className="text-xs text-blue-600" aria-hidden="true" /> : null}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-slate-400">
                      {isOut ? "ناموجود" : `${toFa(offer.stock)} عدد موجود`}
                    </span>
                  </span>
                </span>
                <span className="text-sm font-black whitespace-nowrap text-slate-800">
                  {formatPrice(discountedPrice(offer.price, product.discount))}
                  <span className="mr-1 text-[11px] font-normal text-slate-400">تومان</span>
                </span>
              </label>
            );
          })}
        </fieldset>
      ) : (
        <p className="rounded-xl bg-sky-50/70 p-3 text-sm text-slate-500">
          برای این محصول فروشنده‌ای ثبت نشده است.
        </p>
      )}

      {selected ? <Price price={selected.price} discount={product.discount} /> : null}
      <AddToCart
        disabled={!selected || selected.stock <= 0}
        onAdd={() => selected && onAddToCart(selected)}
      />
      <Counseling />
    </aside>
  );
};

export default Sidebar;
