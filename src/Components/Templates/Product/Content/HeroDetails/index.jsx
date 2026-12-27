import { useEffect, useState } from "react";
import { FaBoxOpen, FaStore } from "react-icons/fa6";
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

// Product hero: gallery with thumbnails, title, rating, and spec chips.
const HeroDetails = ({ product }) => {
  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const [activeImage, setActiveImage] = useState(0);

  // Reset the gallery whenever a different product is opened.
  useEffect(() => {
    setActiveImage(0);
  }, [product.id]);

  const specs = Object.entries({ ...product.filterValues, ...product.customFields }).filter(
    ([, value]) => value !== "" && value !== null && value !== undefined,
  );

  return (
    <section id="product-hero-details" className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm shadow-sky-50">
      <div className="mb-4 flex items-center justify-between gap-3">
        {product.subCategoryTitle ? (
          <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-blue-600">
            {product.subCategoryTitle}
          </span>
        ) : (
          <span />
        )}
        <UsefulButtons title={product.name} />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-2xl bg-sky-50">
            <ProductImage
              src={gallery[activeImage]}
              alt={product.name}
              loading="eager"
              className="h-full w-full object-cover"
            />
            {product.discount > 0 ? (
              <span className="absolute top-3 right-3 rounded-full bg-blue-600 px-2.5 py-1 text-xs font-bold text-white">
                {toFa(product.discount)}٪ تخفیف
              </span>
            ) : null}
          </div>
          {gallery.length > 1 ? (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {gallery.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  aria-label={`تصویر ${toFa(index + 1)} محصول`}
                  aria-pressed={activeImage === index}
                  onClick={() => setActiveImage(index)}
                  className={`size-16 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                    activeImage === index ? "border-blue-600" : "border-sky-100 hover:border-sky-300"
                  }`}
                >
                  <ProductImage src={image} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <h1 className="text-xl leading-9 font-black text-slate-800">{product.name}</h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <StarRating value={product.rating} size="text-sm" />
                {product.rating ? product.rating.toLocaleString("fa-IR") : "بدون امتیاز"}
                {product.commentCount ? ` (${toFa(product.commentCount)} دیدگاه)` : ""}
              </span>
              <span className="flex items-center gap-1.5">
                <FaStore className="text-sky-500" aria-hidden="true" />
                {toFa(product.sellers.length)} فروشنده
              </span>
              <span className="flex items-center gap-1.5">
                <FaBoxOpen className="text-sky-500" aria-hidden="true" />
                {product.stock > 0 ? `${toFa(product.stock)} عدد موجود` : "ناموجود"}
              </span>
            </div>
          </div>

          {specs.length ? (
            <div className="space-y-2">
              <h2 className="text-sm font-black text-slate-700">ویژگی‌ها</h2>
              <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {specs.slice(0, 8).map(([key, value]) => (
                  <div key={key} className="rounded-xl bg-sky-50/70 px-3 py-2">
                    <dt className="text-[11px] text-slate-400">{key}</dt>
                    <dd className="mt-0.5 truncate text-sm font-bold text-slate-700">{specText(value)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default HeroDetails;
