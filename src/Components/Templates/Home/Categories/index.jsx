import { Link } from "react-router";
import { TbArrowDown, TbArrowLeft, TbLayoutGrid } from "react-icons/tb";
import { CATEGORY_ICONS } from "@/Components/Common/categoryIcons";
import ProductImage from "@/Components/Common/ProductImage";
import SectionTitle from "@/Components/Common/SectionTitle";
import { toFa } from "@/lib/format";

// Category link target: home listing filtered by that category.
export const categoryFilterHref = (category) => `/?category=${encodeURIComponent(category.id)}#products`;

// Icon tile panel with a label block; horizontally scrollable on mobile.
export const CategoryTiles = ({ categories = [], products = [], activeId }) => {
  const countFor = (category) => products.filter((p) => p.categoryId === category.id).length;
  return (
    <section id="categories" className="container mt-10 scroll-mt-36" aria-label="دسته‌بندی‌ها">
      <div className="rounded-[28px] border border-line bg-brand-50/70 p-4 shadow-soft sm:p-5">
        <div className="flex items-stretch gap-3">
          <div className="hidden w-44 shrink-0 flex-col justify-center gap-2 rounded-3xl bg-linear-to-b from-brand-700 to-brand-600 px-5 py-4 text-white lg:flex">
            <TbLayoutGrid aria-hidden="true" className="text-2xl text-accent-200" />
            <h2 className="text-lg font-bold">دسته‌بندی‌ها</h2>
            <p className="text-xs leading-6 text-brand-50/85">
              دسترسی سریع به همه بخش‌های فروشگاه
            </p>
            <span className="mt-1 flex size-9 items-center justify-center rounded-full bg-white text-brand-700">
              <TbArrowLeft aria-hidden="true" />
            </span>
          </div>

          <ul className="scrollbar-none -mx-1 flex flex-1 gap-3 overflow-x-auto px-1 pb-1 md:grid md:grid-cols-4 md:overflow-visible xl:grid-cols-8">
            {categories.map((category) => {
              const Icon = CATEGORY_ICONS[category.iconKey];
              const isActive = category.id === activeId;
              return (
                <li key={category.id} className="shrink-0 md:shrink">
                  <Link
                    to={categoryFilterHref(category)}
                    aria-current={isActive ? "true" : undefined}
                    className={`group flex h-full min-h-32 w-28 cursor-pointer flex-col items-center justify-center gap-2.5 rounded-3xl border p-4 text-center transition duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] md:w-auto ${
                      isActive
                        ? "border-brand-700 bg-brand-700 text-white shadow-card"
                        : "border-line bg-surface shadow-soft hover:border-brand-300 hover:shadow-card"
                    }`}
                  >
                    <span
                      className={`flex size-13 items-center justify-center rounded-2xl text-[26px] transition-transform duration-300 group-hover:scale-110 ${
                        isActive ? "bg-white/15 text-white" : "text-white shadow-soft"
                      }`}
                      style={
                        isActive
                          ? undefined
                          : {
                              backgroundImage: `linear-gradient(135deg, ${category.gradient?.[0] ?? "#0f766e"}, ${category.gradient?.[1] ?? "#14b8a6"})`,
                            }
                      }
                    >
                      {Icon ? <Icon aria-hidden="true" /> : null}
                    </span>
                    <span className={`text-sm font-semibold ${isActive ? "text-white" : "text-ink"}`}>
                      {category.title}
                    </span>
                    <span className={`text-[11px] ${isActive ? "text-brand-50/85" : "text-muted"}`}>
                      {countFor(category) ? `${toFa(countFor(category))} کالا` : category.tagline}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

// Large image cards for popular categories: visual on top, title panel below.
export const PopularCategories = ({ categories = [], products = [] }) => {
  const countFor = (category) => products.filter((p) => p.categoryId === category.id).length;
  const popular = [...categories].sort((a, b) => countFor(b) - countFor(a)).slice(0, 4);
  if (!popular.length) return null;
  return (
    <section className="container my-14" aria-label="دسته‌بندی‌های محبوب">
      <SectionTitle
        text="دسته‌بندی‌های پرطرفدار"
        description="پربازدیدترین بخش‌های فروشگاه شاپینو"
        href="#categories"
        linkText="همه دسته‌ها"
      />
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {popular.map((category) => (
          <Link
            key={category.id}
            to={categoryFilterHref(category)}
            className="group block cursor-pointer overflow-hidden rounded-[24px] border border-line bg-surface shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.99]"
          >
            <span className="relative block overflow-hidden">
              <ProductImage
                src={category.image}
                alt={category.title}
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span
                className="absolute right-4 bottom-4 flex size-10 items-center justify-center rounded-full bg-white/92 text-brand-700 shadow-soft backdrop-blur transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              >
                <TbArrowDown />
              </span>
            </span>
            <span className="block px-5 py-4 text-center">
              <span className="block text-base font-bold text-ink">{category.title}</span>
              <span className="mt-1 block text-xs text-muted">
                {toFa(countFor(category))} کالا · {category.tagline}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};
