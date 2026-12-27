import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { TbAdjustmentsHorizontal, TbChevronLeft, TbX } from "react-icons/tb";
import FilterPanel from "@/Components/Templates/Products/FilterPanel";
import FilteredResults from "@/Components/Templates/Home/FilteredResults";
import useCategories from "@/lib/Hooks/useCategories";
import useProducts from "@/lib/Hooks/useProducts";
import {
  SORT_OPTIONS,
  brandFacets,
  countActiveFilters,
  emptyFilters,
  filterProducts,
  filtersToParams,
  findCategory,
  parseFilters,
  priceBounds,
} from "@/lib/productFilters";
import { formatPrice, toFa } from "@/lib/format";

// Listing titles for the sorted views linked from home "view all" pills.
const SORT_TITLES = {
  discount: "پیشنهادهای شگفت‌انگیز",
  bestselling: "پرفروش‌ترین‌ها",
  newest: "جدیدترین محصولات",
};

// Product listing page: URL-synced filters, sort pills, responsive drawer.
const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerCloseRef = useRef(null);

  const { categories } = useCategories();
  const catalog = useProducts({ limit: 100 });
  const products = catalog.products;

  // Filters live in the URL so views are shareable and back-button friendly.
  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);
  const bounds = useMemo(() => priceBounds(products), [products]);
  const results = useMemo(() => filterProducts(products, filters), [products, filters]);
  // Brand counts reflect the current category/search scope, not other filters.
  const brands = useMemo(
    () =>
      brandFacets(
        filterProducts(products, { ...emptyFilters(), q: filters.q, category: filters.category }),
      ),
    [products, filters.q, filters.category],
  );
  const activeCount = countActiveFilters(filters);
  const activeCategory = filters.category ? findCategory(categories, filters.category) : null;

  const title = filters.q
    ? `نتایج جستجو برای «${filters.q}»`
    : activeCategory
      ? `محصولات ${activeCategory.title}`
      : searchParams.has("sort")
        ? (SORT_TITLES[filters.sort] ?? "همه محصولات شاپینو")
        : "همه محصولات شاپینو";

  // Patch filters and write them back to the URL without a history entry.
  const patchFilters = (patch) => {
    const next = { ...filters, ...patch };
    setSearchParams(filtersToParams(next), { replace: true, preventScrollReset: true });
  };
  const clearFilters = () => {
    setSearchParams(filtersToParams({ ...emptyFilters(), sort: filters.sort }), {
      replace: true,
      preventScrollReset: true,
    });
  };

  // Mobile drawer: Escape closes, focus moves in, body scroll locks.
  useEffect(() => {
    if (!drawerOpen) return undefined;
    drawerCloseRef.current?.focus();
    const onKeyDown = (event) => event.key === "Escape" && setDrawerOpen(false);
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  // Removable chips summarizing every active filter above the grid.
  const chips = [
    ...(filters.q
      ? [{ key: "q", label: `جستجو: ${filters.q}`, clear: () => patchFilters({ q: "" }) }]
      : []),
    ...(activeCategory
      ? [{ key: "category", label: activeCategory.title, clear: () => patchFilters({ category: "" }) }]
      : []),
    ...filters.brands.map((brand) => ({
      key: `brand-${brand}`,
      label: `برند ${brand}`,
      clear: () => patchFilters({ brands: filters.brands.filter((item) => item !== brand) }),
    })),
    ...(filters.minPrice != null || filters.maxPrice != null
      ? [
          {
            key: "price",
            label: `${formatPrice(filters.minPrice ?? bounds.min)} تا ${formatPrice(filters.maxPrice ?? bounds.max)} تومان`,
            clear: () => patchFilters({ minPrice: null, maxPrice: null }),
          },
        ]
      : []),
    ...(filters.availableOnly
      ? [{ key: "available", label: "فقط موجود", clear: () => patchFilters({ availableOnly: false }) }]
      : []),
    ...(filters.discountOnly
      ? [{ key: "discount", label: "فقط تخفیف‌دار", clear: () => patchFilters({ discountOnly: false }) }]
      : []),
    ...(filters.minRating > 0
      ? [
          {
            key: "rating",
            label: `امتیاز ${filters.minRating.toLocaleString("fa-IR")} به بالا`,
            clear: () => patchFilters({ minRating: 0 }),
          },
        ]
      : []),
  ];

  const panel = (
    <FilterPanel
      filters={filters}
      categories={categories}
      products={products}
      brands={brands}
      bounds={bounds}
      activeCount={activeCount}
      onPatch={patchFilters}
      onClear={clearFilters}
    />
  );

  return (
    <main className="container my-8 pb-16 lg:my-10">
      <nav aria-label="مسیر صفحه" className="mb-4 flex flex-wrap items-center gap-1 text-xs font-medium text-muted">
        <Link to="/" className="rounded-full px-2 py-1 transition-colors hover:bg-brand-50 hover:text-brand-700">
          خانه
        </Link>
        <TbChevronLeft aria-hidden="true" />
        <span className="px-2 py-1 font-semibold text-ink-soft" aria-current="page">
          محصولات
        </span>
        {activeCategory ? (
          <>
            <TbChevronLeft aria-hidden="true" />
            <span className="px-2 py-1 font-semibold text-brand-700">{activeCategory.title}</span>
          </>
        ) : null}
      </nav>

      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-ink sm:text-[28px]">
            <span className="h-8 w-1.5 rounded-full bg-linear-to-b from-accent-500 to-brand-600" aria-hidden="true" />
            {title}
          </h1>
          <p className="mt-2 text-sm text-muted" aria-live="polite">
            {catalog.isLoading
              ? "در حال دریافت محصولات…"
              : `${toFa(results.length)} کالا از ${toFa(products.length)} کالای فروشگاه`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="relative flex min-h-11 items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-soft transition-colors hover:bg-brand-700 lg:hidden"
          aria-haspopup="dialog"
        >
          <TbAdjustmentsHorizontal aria-hidden="true" className="text-lg" />
          فیلترها
          {activeCount > 0 ? (
            <span className="flex size-5 items-center justify-center rounded-full bg-accent-500 text-[11px] font-bold text-white">
              {toFa(activeCount)}
            </span>
          ) : null}
        </button>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="sticky top-40 hidden lg:block" aria-label="فیلتر محصولات">
          {panel}
        </aside>

        <section aria-label="نتایج محصولات" className="min-w-0">
          <div className="mb-4 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none" role="radiogroup" aria-label="مرتب‌سازی">
            <span className="shrink-0 text-xs font-bold text-muted">مرتب‌سازی:</span>
            {SORT_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={filters.sort === option.value}
                onClick={() => patchFilters({ sort: option.value })}
                className={`min-h-10 shrink-0 rounded-full border px-4 py-2 text-[13px] font-bold whitespace-nowrap transition-colors ${
                  filters.sort === option.value
                    ? "border-brand-600 bg-brand-600 text-white shadow-soft"
                    : "border-line bg-surface text-ink-soft hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {chips.length ? (
            <ul className="mb-4 flex flex-wrap items-center gap-2" aria-label="فیلترهای فعال">
              {chips.map((chip) => (
                <li key={chip.key}>
                  <button
                    type="button"
                    onClick={chip.clear}
                    aria-label={`حذف فیلتر ${chip.label}`}
                    className="flex min-h-9 items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700 transition-colors hover:border-accent-300 hover:bg-accent-50 hover:text-accent-600"
                  >
                    {chip.label}
                    <TbX aria-hidden="true" />
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="min-h-9 rounded-full px-3 py-1.5 text-xs font-bold text-accent-600 transition-colors hover:bg-accent-50"
                >
                  حذف همه
                </button>
              </li>
            </ul>
          ) : null}

          <FilteredResults
            products={results}
            isLoading={catalog.isLoading}
            error={catalog.error}
            onRetry={catalog.reload}
            onClear={clearFilters}
          />
        </section>
      </div>

      {drawerOpen ? (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="فیلتر محصولات">
          <button
            type="button"
            aria-label="بستن فیلترها"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/45 backdrop-blur-[2px]"
          />
          <div className="absolute inset-y-0 right-0 flex w-[min(340px,88vw)] flex-col bg-canvas shadow-pop">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-sm font-bold text-ink">فیلتر محصولات</span>
              <button
                ref={drawerCloseRef}
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="بستن"
                className="flex size-10 items-center justify-center rounded-full border border-line bg-surface text-lg text-ink"
              >
                <TbX aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">{panel}</div>
            <div className="border-t border-line bg-surface p-4">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex min-h-12 w-full items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white transition-colors hover:bg-brand-700"
              >
                مشاهده {toFa(results.length)} کالا
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
};

export default ProductsPage;
