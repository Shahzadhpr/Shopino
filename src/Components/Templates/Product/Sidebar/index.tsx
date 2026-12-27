import { useEffect, useState } from "react";
import { TbCircleCheck, TbBuildingStore, TbMapPin, TbMinus, TbPlus, TbStarFilled } from "react-icons/tb";
import { discountedPrice, formatPrice, toFa } from "@/lib/format";
import AddToCart from "./Fragments/AddToCart";
import Counseling from "./Fragments/Counseling";
import MiniProduct from "./Fragments/MiniProduct";
import NoticeDescription from "./Fragments/NoticeDescription";
import Price from "./Fragments/Price";

// Buy sidebar: multi-vendor offers, quantity, price and buy actions.
const Sidebar = ({ product, selectedSellerId, onSelectSeller, onAddToCart, onBuyNow }) => {
  const offers = [...product.sellers].sort((a, b) => a.price - b.price);
  const selected =
    offers.find((offer) => offer.sellerId === selectedSellerId) ?? offers[0] ?? null;
  const [quantity, setQuantity] = useState(1);

  // Quantity resets when the shopper switches seller or product.
  useEffect(() => {
    setQuantity(1);
  }, [selectedSellerId, product.id]);

  const maxQuantity = selected?.stock ?? 0;

  return (
    <aside className="h-max w-full min-w-0 space-y-4 overflow-hidden rounded-3xl border border-line bg-surface p-4 shadow-soft sm:p-5 lg:sticky lg:top-36">
      <MiniProduct product={product} />
      <NoticeDescription />

      {offers.length ? (
        <fieldset className="min-w-0 space-y-2">
          <legend className="mb-1 text-xs font-bold text-ink">
            فروشنده‌ها ({toFa(offers.length)})
          </legend>
          {offers.map((offer) => {
            const isSelected = selected?.sellerId === offer.sellerId;
            const isOut = offer.stock <= 0;
            return (
              <label
                key={offer.offerId ?? offer.sellerId}
                className={`flex w-full min-w-0 cursor-pointer flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-2xl border p-3 transition ${
                  isSelected
                    ? "border-brand-600 bg-brand-50 ring-2 ring-brand-600/15"
                    : "border-line hover:border-brand-300"
                } ${isOut ? "opacity-55" : ""}`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <input
                    type="radio"
                    name="seller-offer"
                    value={offer.sellerId ?? ""}
                    checked={isSelected}
                    disabled={isOut}
                    onChange={() => onSelectSeller(offer.sellerId)}
                    className="accent-brand-600"
                  />
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                      <TbBuildingStore className="shrink-0 text-brand-600" aria-hidden="true" />
                      <span className="truncate">{offer.sellerName}</span>
                      {offer.isOfficial ? (
                        <span className="flex shrink-0 items-center gap-0.5 rounded-full bg-brand-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          <TbCircleCheck aria-hidden="true" />
                          رسمی
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-muted">
                      {offer.sellerRating ? (
                        <span className="flex items-center gap-0.5">
                          <TbStarFilled className="text-amber-400" aria-hidden="true" />
                          {offer.sellerRating.toLocaleString("fa-IR")}
                        </span>
                      ) : null}
                      {offer.sellerCity ? (
                        <span className="flex items-center gap-0.5">
                          <TbMapPin aria-hidden="true" />
                          {offer.sellerCity}
                        </span>
                      ) : null}
                      <span className={isOut ? "font-semibold text-accent-600" : offer.stock <= 5 ? "font-semibold text-accent-600" : ""}>
                        {isOut
                          ? "ناموجود"
                          : offer.stock <= 5
                            ? `فقط ${toFa(offer.stock)} عدد مانده`
                            : `${toFa(offer.stock)} عدد موجود`}
                      </span>
                    </span>
                  </span>
                </span>
                <span className="shrink-0 text-sm font-bold whitespace-nowrap text-ink">
                  {formatPrice(discountedPrice(offer.price, product.discount))}
                  <span className="mr-1 text-[11px] font-medium text-muted">تومان</span>
                </span>
              </label>
            );
          })}
        </fieldset>
      ) : (
        <p className="rounded-2xl bg-canvas p-3 text-sm text-muted">
          برای این محصول فروشنده‌ای ثبت نشده است.
        </p>
      )}

      {selected && selected.stock > 0 ? (
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-ink-soft">تعداد</span>
          <div className="flex items-center gap-2 rounded-full border border-line bg-canvas p-1">
            <button
              type="button"
              aria-label="کاهش تعداد"
              disabled={quantity <= 1}
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              className="flex size-8 items-center justify-center rounded-full bg-surface text-ink-soft shadow-soft transition hover:text-brand-700 disabled:opacity-40"
            >
              <TbMinus aria-hidden="true" />
            </button>
            <span className="min-w-8 text-center text-sm font-bold text-ink">{toFa(quantity)}</span>
            <button
              type="button"
              aria-label="افزایش تعداد"
              disabled={quantity >= maxQuantity}
              onClick={() => setQuantity((value) => Math.min(maxQuantity, value + 1))}
              className="flex size-8 items-center justify-center rounded-full bg-surface text-ink-soft shadow-soft transition hover:text-brand-700 disabled:opacity-40"
            >
              <TbPlus aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      {selected ? <Price price={selected.price} discount={product.discount} /> : null}
      <AddToCart
        disabled={!selected || selected.stock <= 0}
        onAdd={() => selected && onAddToCart(selected, quantity)}
        onBuyNow={() => selected && onBuyNow(selected, quantity)}
      />
      <Counseling />
    </aside>
  );
};

export default Sidebar;
