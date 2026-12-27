import { Link } from "react-router";
import { TbArrowLeft } from "react-icons/tb";
import { CATEGORY_ICONS } from "@/Components/Common/categoryIcons";
import ProductImage from "@/Components/Common/ProductImage";
import SectionTitle from "@/Components/Common/SectionTitle";
import { toFa } from "@/lib/format";

// Category link target: home listing filtered by that category.
export const categoryFilterHref = (category) => `/?category=${encodeURIComponent(category.id)}#products`;

// Icon tile row for every category; horizontally scrollable on mobile.
export const CategoryTiles = ({ categories = [], activeId }) => (
  <section id="categories" className="container mt-10 scroll-mt-36" aria-label="دسته‌بندی‌ها">
    <SectionTitle text="خرید بر اساس دسته‌بندی" description="دسته موردنظرتان را انتخاب کنید تا محصولاتش را ببینید" />
    <ul className="scrollbar-none -mx-4 mt-6 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:grid-cols-8">
      {categories.map((category) => {
        const Icon = CATEGORY_ICONS[category.iconKey];
        const isActive = category.id === activeId;
        return (
          <li key={category.id} className="shrink-0 sm:shrink">
            <Link
              to={categoryFilterHref(category)}
              aria-current={isActive ? "true" : undefined}
              className={`group flex w-28 flex-col items-center gap-3 rounded-xl border p-4 text-center shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card sm:w-auto ${
                isActive ? "border-brand-600 bg-brand-50" : "border-line bg-surface hover:border-brand-300"
              }`}
            >
              <span
                className="flex size-14 items-center justify-center rounded-2xl text-[26px] text-white shadow-soft transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundImage: `linear-gradient(135deg, ${category.gradient?.[0] ?? "#0f766e"}, ${category.gradient?.[1] ?? "#14b8a6"})` }}
              >
                {Icon ? <Icon aria-hidden="true" /> : null}
              </span>
              <span className={`text-sm font-black ${isActive ? "text-brand-700" : "text-ink"}`}>{category.title}</span>
              <span className="text-[11px] leading-5 text-muted">{category.tagline}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  </section>
);

// Large image cards for the most popular categories, with product counts.
export const PopularCategories = ({ categories = [], products = [] }) => {
  const countFor = (category) => products.filter((p) => p.categoryId === category.id).length;
  const popular = [...categories].sort((a, b) => countFor(b) - countFor(a)).slice(0, 4);
  if (!popular.length) return null;
  return (
    <section className="container my-14" aria-label="دسته‌بندی‌های محبوب">
      <SectionTitle text="دسته‌بندی‌های محبوب" description="پربازدیدترین بخش‌های فروشگاه شاپینو" href="#categories" linkText="همه دسته‌ها" />
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {popular.map((category) => (
          <Link
            key={category.id}
            to={categoryFilterHref(category)}
            className="group relative block overflow-hidden rounded-xl shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card"
          >
            <ProductImage
              src={category.image}
              alt={category.title}
              width={800}
              height={600}
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-linear-to-t from-ink/75 via-ink/10 to-transparent" aria-hidden="true" />
            <span className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-3 text-white">
              <span>
                <span className="block text-lg font-black">{category.title}</span>
                <span className="mt-1 block text-xs text-white/85">
                  {toFa(countFor(category))} کالا · {category.tagline}
                </span>
              </span>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-lg text-brand-700 shadow-soft transition-transform duration-300 group-hover:-translate-x-1">
                <TbArrowLeft aria-hidden="true" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};
