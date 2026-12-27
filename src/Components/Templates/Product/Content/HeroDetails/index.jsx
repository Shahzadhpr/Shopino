import { useEffect, useState } from "react";
import { TbBox, TbBuildingStore, TbRefresh, TbShieldCheck, TbTruckDelivery } from "react-icons/tb";
import ProductImage from "@/Components/Common/ProductImage";
import StarRating from "@/Components/Common/StarRating";
import { toFa } from "@/lib/format";
import UsefulButtons from "./Fragments/UsefulButtons";

// Render one spec value as plain text (never as HTML).
const specText = (value) => {
  if (value === null || value === undefined) return "—";
  if (typeof value === "object") return JSON.stringify(value).slice(0, 120);
  return String(value);
};

// Gallery views reuse the sample visual with different crops (demo gallery).
const VIEWS = [
  { label: "نمای اصلی", className: "scale-100" },
  { label: "نمای نزدیک", className: "scale-[1.45]" },
  { label: "جزئیات", className: "scale-[1.9] translate-x-6 translate-y-4" },
];

const TRUST = [
  { icon: TbShieldCheck, label: "ضمانت اصالت کالا" },
  { icon: TbTruckDelivery, label: "ارسال سریع سراسری" },
  { icon: TbRefresh, label: "۷ روز ضمانت بازگشت" },
];

// Product hero: gallery, title, rating, colors, specs and trust pills.
const HeroDetails = ({ product }) => {
  const [activeView, setActiveView] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);

  // Reset gallery and color whenever a different product is opened.
  useEffect(() => {
    setActiveView(0);
    setSelectedColor(0);
  }, [product.id]);

  const specs = Object.entries({ ...product.filterValues, ...product.customFields }).filter(
    ([, value]) => value !== "" && value !== null && value !== undefined,
  );
  const color = product.colors[selectedColor];

  return (
    <section id="product-hero-details" className="rounded-3xl border border-line bg-surface p-5 shadow-soft sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {product.brand ? (
            <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-semibold text-white">{product.brand}</span>
          ) : null}
          {product.subCategoryTitle ? (
            <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-700">
              {product.subCategoryTitle}
            </span>
          ) : null}
          {product.amazing ? (
            <span className="rounded-full bg-accent-500 px-3 py-1 text-[11px] font-semibold text-white">پیشنهاد شگفت‌انگیز</span>
          ) : null}
        </div>
        <UsefulButtons title={product.name} commentCount={product.commentCount} />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-brand-50">
            <ProductImage
              src={product.image}
              alt={product.name}
              loading="eager"
              width={800}
              height={600}
              className={`h-full w-full object-cover transition-transform duration-500 ${VIEWS[activeView].className}`}
            />
            {product.discount > 0 ? (
              <span className="absolute top-3 right-3 rounded-full bg-accent-500 px-3 py-1 text-xs font-bold text-white shadow-soft">
                {toFa(product.discount)}٪ تخفیف
              </span>
            ) : null}
            <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-ink-soft backdrop-blur">
              {VIEWS[activeView].label}
              {color ? ` · ${color.name}` : ""}
            </span>
          </div>
          <div className="flex gap-2" role="group" aria-label="نمای‌های محصول">
            {VIEWS.map((view, index) => (
              <button
                key={view.label}
                type="button"
                aria-label={view.label}
                aria-pressed={activeView === index}
                onClick={() => setActiveView(index)}
                className={`relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition ${
                  activeView === index ? "border-brand-600" : "border-line hover:border-brand-300"
                }`}
              >
                <ProductImage src={product.image} alt="" className={`h-full w-full object-cover ${view.className}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-3">
            <h1 className="text-xl leading-9 font-bold text-ink sm:text-2xl sm:leading-10">{product.name}</h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
              <span className="flex items-center gap-1.5">
                <StarRating value={product.rating} size="text-sm" />
                <span className="font-semibold text-ink-soft">
                  {product.rating ? product.rating.toLocaleString("fa-IR") : "بدون امتیاز"}
                </span>
                {product.commentCount ? `(${toFa(product.commentCount)} دیدگاه)` : ""}
              </span>
              <span className="flex items-center gap-1.5">
                <TbBuildingStore className="text-base text-brand-600" aria-hidden="true" />
                {toFa(product.sellers.length)} فروشنده
              </span>
              <span className="flex items-center gap-1.5">
                <TbBox className="text-base text-brand-600" aria-hidden="true" />
                {product.stock > 0 ? `${toFa(product.stock)} عدد موجود` : "ناموجود"}
              </span>
              {product.salesCount ? <span>{toFa(product.salesCount)} فروش</span> : null}
            </div>
            {product.description ? (
              <p className="text-sm leading-7 text-muted">{product.description}</p>
            ) : null}
          </div>

          {product.colors.length ? (
            <fieldset>
              <legend className="mb-2 text-xs font-semibold text-ink-soft">
                رنگ: <span className="font-medium text-muted">{color?.name}</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((entry, index) => (
                  <button
                    key={entry.name}
                    type="button"
                    aria-label={`رنگ ${entry.name}`}
                    aria-pressed={selectedColor === index}
                    onClick={() => setSelectedColor(index)}
                    className={`flex items-center gap-2 rounded-full border py-1.5 pr-1.5 pl-3 text-xs font-medium transition ${
                      selectedColor === index
                        ? "border-brand-600 bg-brand-50 text-brand-800 ring-2 ring-brand-600/15"
                        : "border-line bg-surface text-ink-soft hover:border-brand-300"
                    }`}
                  >
                    <span
                      className="size-5 rounded-full border border-black/10"
                      style={{ backgroundColor: /^#[0-9a-f]{6}$/i.test(entry.hex ?? "") ? entry.hex : "#e7e5dd" }}
                      aria-hidden="true"
                    />
                    {entry.name}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          {specs.length ? (
            <div className="space-y-2">
              <h2 className="text-sm font-bold text-ink">ویژگی‌های کلیدی</h2>
              <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {specs.slice(0, 6).map(([key, value]) => (
                  <div key={key} className="rounded-2xl bg-canvas px-3.5 py-2.5">
                    <dt className="text-[11px] text-muted">{key}</dt>
                    <dd className="mt-0.5 truncate text-sm font-semibold text-ink-soft">{specText(value)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {product.tags.length ? (
            <div className="flex flex-wrap gap-1.5">
              {product.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-muted">
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-line pt-5 sm:grid-cols-3">
        {TRUST.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center justify-center gap-2 rounded-full bg-brand-50 px-3 py-2.5 text-xs font-semibold text-brand-800">
            <Icon className="text-lg text-brand-600" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default HeroDetails;
