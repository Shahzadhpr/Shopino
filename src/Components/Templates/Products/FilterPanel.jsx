import { useEffect, useState } from "react";
import { TbChevronDown, TbStarFilled, TbX } from "react-icons/tb";
import { CATEGORY_ICONS } from "@/Components/Common/categoryIcons";
import { RATING_OPTIONS, categoryCount } from "@/lib/productFilters";
import { formatPrice, toFa } from "@/lib/format";
import { onlyDigits } from "@/lib/digits";

// One titled filter block inside the panel card.
const FilterSection = ({ title, children }) => (
  <section className="border-b border-line/70 px-5 py-4 last:border-b-0">
    <h3 className="mb-3 text-sm font-bold text-ink">{title}</h3>
    {children}
  </section>
);

// Pill toggle switch row (availability / discount-only).
const ToggleRow = ({ label, hint, checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className="flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl px-1 text-right transition-colors hover:bg-brand-50/70"
  >
    <span>
      <span className="block text-sm font-semibold text-ink">{label}</span>
      {hint ? <span className="block text-[11px] text-muted">{hint}</span> : null}
    </span>
    <span
      aria-hidden="true"
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${checked ? "bg-brand-600" : "bg-line"}`}
    >
      <span
        className={`absolute top-0.5 size-5 rounded-full bg-white shadow-soft transition-all duration-300 ${checked ? "right-[22px]" : "right-0.5"}`}
      />
    </span>
  </button>
);

// Category tree filter: roots always visible, subs/leaves of the active root.
const CategoryFilter = ({ categories, products, value, onChange }) => {
  const activeRoot = categories.find(
    (root) =>
      root.id === value ||
      root.subCategories?.some(
        (sub) => sub.id === value || sub.subCategories?.some((leaf) => leaf.id === value),
      ),
  );
  const rowClass = (isActive) =>
    `flex min-h-11 w-full items-center gap-2.5 rounded-full px-3.5 py-2 text-right text-sm transition-colors ${
      isActive
        ? "bg-brand-600 font-bold text-white shadow-soft"
        : "font-medium text-ink-soft hover:bg-brand-50 hover:text-brand-700"
    }`;
  const countClass = (isActive) =>
    `mr-auto rounded-full px-2 py-0.5 text-[11px] font-bold ${isActive ? "bg-white/20 text-white" : "bg-brand-50 text-brand-700"}`;

  return (
    <ul className="space-y-1">
      <li>
        <button type="button" onClick={() => onChange("")} className={rowClass(!value)} aria-pressed={!value}>
          همه دسته‌بندی‌ها
          <span className={countClass(!value)}>{toFa(products.length)}</span>
        </button>
      </li>
      {categories.map((root) => {
        const Icon = CATEGORY_ICONS[root.iconKey];
        const isRootActive = root.id === value;
        const isExpanded = activeRoot?.id === root.id;
        return (
          <li key={root.id}>
            <button
              type="button"
              onClick={() => onChange(isRootActive ? "" : root.id)}
              className={rowClass(isRootActive)}
              aria-pressed={isRootActive}
              aria-expanded={isExpanded}
            >
              {Icon ? <Icon aria-hidden="true" className="shrink-0 text-lg" /> : null}
              <span className="truncate">{root.title}</span>
              <TbChevronDown
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""} ${isRootActive ? "text-white" : "text-muted"}`}
              />
              <span className={countClass(isRootActive)}>{toFa(categoryCount(products, root.id))}</span>
            </button>
            {isExpanded ? (
              <ul className="mt-1 space-y-0.5 border-r-2 border-brand-100 pr-3">
                {(root.subCategories ?? []).map((sub) => (
                  <li key={sub.id}>
                    <button
                      type="button"
                      onClick={() => onChange(sub.id === value ? root.id : sub.id)}
                      className={rowClass(sub.id === value)}
                      aria-pressed={sub.id === value}
                    >
                      <span className="truncate">{sub.title}</span>
                      <span className={countClass(sub.id === value)}>
                        {toFa(categoryCount(products, sub.id))}
                      </span>
                    </button>
                    {sub.id === value ||
                    sub.subCategories?.some((leaf) => leaf.id === value) ? (
                      <ul className="mt-0.5 flex flex-wrap gap-1.5 pr-2 pb-1">
                        {(sub.subCategories ?? []).map((leaf) => (
                          <li key={leaf.id}>
                            <button
                              type="button"
                              onClick={() => onChange(leaf.id === value ? sub.id : leaf.id)}
                              aria-pressed={leaf.id === value}
                              className={`min-h-9 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                leaf.id === value
                                  ? "border-accent-500 bg-accent-500 text-white"
                                  : "border-line bg-surface text-ink-soft hover:border-brand-300 hover:text-brand-700"
                              }`}
                            >
                              {leaf.title}
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
};

// Brand checkbox list with facet counts.
const BrandFilter = ({ brands, value, onChange }) => {
  const toggle = (name) =>
    onChange(value.includes(name) ? value.filter((brand) => brand !== name) : [...value, name]);
  if (!brands.length) return <p className="text-xs text-muted">برندی در این بخش نیست.</p>;
  return (
    <ul className="scrollbar-none max-h-64 space-y-0.5 overflow-y-auto pl-1">
      {brands.map((brand) => {
        const checked = value.includes(brand.name);
        return (
          <li key={brand.name}>
            <label className="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-full px-2.5 text-sm transition-colors hover:bg-brand-50/70">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(brand.name)}
                className="size-4.5 shrink-0 cursor-pointer accent-brand-600"
              />
              <span className={`truncate ${checked ? "font-bold text-brand-700" : "font-medium text-ink-soft"}`}>
                {brand.name}
              </span>
              <span className="mr-auto text-[11px] text-muted">{toFa(brand.count)} کالا</span>
            </label>
          </li>
        );
      })}
    </ul>
  );
};

// Price range: dual sliders plus exact Toman inputs, kept in sync.
const PriceFilter = ({ bounds, minPrice, maxPrice, onChange }) => {
  const min = minPrice ?? bounds.min;
  const max = maxPrice ?? bounds.max;
  const [draft, setDraft] = useState({ min: String(min), max: String(max) });

  // Keep the text inputs aligned when sliders or URL change the range.
  useEffect(() => setDraft({ min: String(min), max: String(max) }), [min, max]);

  const commit = (nextMin, nextMax) => {
    const clampedMin = Math.min(Math.max(nextMin, bounds.min), bounds.max);
    const clampedMax = Math.min(Math.max(nextMax, bounds.min), bounds.max);
    onChange({
      minPrice: clampedMin <= bounds.min ? null : Math.min(clampedMin, clampedMax),
      maxPrice: clampedMax >= bounds.max ? null : Math.max(clampedMin, clampedMax),
    });
  };
  const inputClass =
    "h-11 w-full rounded-full border border-line bg-canvas px-3 text-center text-[13px] font-semibold text-ink transition-colors focus:border-brand-300";
  const sliderClass = "w-full accent-brand-600";

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <label className="flex-1">
          <span className="mb-1 block text-center text-[11px] text-muted">از (تومان)</span>
          <input
            value={draft.min}
            inputMode="numeric"
            dir="ltr"
            aria-label="حداقل قیمت به تومان"
            onChange={(event) => setDraft((prev) => ({ ...prev, min: onlyDigits(event.target.value, 12) }))}
            onBlur={() => commit(Number(draft.min) || bounds.min, max)}
            onKeyDown={(event) => event.key === "Enter" && commit(Number(draft.min) || bounds.min, max)}
            className={inputClass}
          />
        </label>
        <span className="mt-5 text-muted" aria-hidden="true">–</span>
        <label className="flex-1">
          <span className="mb-1 block text-center text-[11px] text-muted">تا (تومان)</span>
          <input
            value={draft.max}
            inputMode="numeric"
            dir="ltr"
            aria-label="حداکثر قیمت به تومان"
            onChange={(event) => setDraft((prev) => ({ ...prev, max: onlyDigits(event.target.value, 12) }))}
            onBlur={() => commit(min, Number(draft.max) || bounds.max)}
            onKeyDown={(event) => event.key === "Enter" && commit(min, Number(draft.max) || bounds.max)}
            className={inputClass}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 flex justify-between text-[11px] text-muted">
          <span>حداقل</span>
          <span className="font-bold text-brand-700">{formatPrice(min)} تومان</span>
        </span>
        <input
          type="range"
          aria-label="حداقل قیمت"
          min={bounds.min}
          max={bounds.max}
          step={100000}
          value={min}
          onChange={(event) => commit(Number(event.target.value), max)}
          className={sliderClass}
        />
      </label>
      <label className="block">
        <span className="mb-1 flex justify-between text-[11px] text-muted">
          <span>حداکثر</span>
          <span className="font-bold text-brand-700">{formatPrice(max)} تومان</span>
        </span>
        <input
          type="range"
          aria-label="حداکثر قیمت"
          min={bounds.min}
          max={bounds.max}
          step={100000}
          value={max}
          onChange={(event) => commit(min, Number(event.target.value))}
          className={sliderClass}
        />
      </label>
    </div>
  );
};

// Rating choices as selectable pills with a star mark.
const RatingFilter = ({ value, onChange }) => (
  <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="حداقل امتیاز">
    {RATING_OPTIONS.map((option) => (
      <button
        key={option.value}
        type="button"
        role="radio"
        aria-checked={value === option.value}
        onClick={() => onChange(option.value)}
        className={`flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${
          value === option.value
            ? "border-brand-600 bg-brand-600 text-white shadow-soft"
            : "border-line bg-surface text-ink-soft hover:border-brand-300 hover:text-brand-700"
        }`}
      >
        {option.value > 0 ? <TbStarFilled aria-hidden="true" className="text-amber-400" /> : null}
        {option.label}
      </button>
    ))}
  </div>
);

// Full filter panel (desktop sidebar and mobile drawer share this component).
const FilterPanel = ({
  filters,
  categories,
  products,
  brands,
  bounds,
  activeCount,
  onPatch,
  onClear,
}) => (
  <div className="overflow-hidden rounded-[28px] border border-line bg-surface shadow-soft">
    <div className="flex items-center justify-between gap-3 bg-brand-50/70 px-5 py-4">
      <h2 className="flex items-center gap-2 text-base font-bold text-ink">
        فیلترها
        {activeCount > 0 ? (
          <span className="flex size-6 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-white">
            {toFa(activeCount)}
          </span>
        ) : null}
      </h2>
      {activeCount > 0 ? (
        <button
          type="button"
          onClick={onClear}
          className="flex min-h-9 items-center gap-1 rounded-full border border-accent-200 bg-surface px-3 py-1.5 text-xs font-bold text-accent-600 transition-colors hover:bg-accent-50"
        >
          <TbX aria-hidden="true" />
          حذف همه
        </button>
      ) : null}
    </div>
    <FilterSection title="دسته‌بندی">
      <CategoryFilter
        categories={categories}
        products={products}
        value={filters.category}
        onChange={(category) => onPatch({ category })}
      />
    </FilterSection>
    <FilterSection title="برند">
      <BrandFilter brands={brands} value={filters.brands} onChange={(next) => onPatch({ brands: next })} />
    </FilterSection>
    <FilterSection title="محدوده قیمت">
      <PriceFilter
        bounds={bounds}
        minPrice={filters.minPrice}
        maxPrice={filters.maxPrice}
        onChange={onPatch}
      />
    </FilterSection>
    <FilterSection title="امتیاز خریداران">
      <RatingFilter value={filters.minRating} onChange={(minRating) => onPatch({ minRating })} />
    </FilterSection>
    <div className="space-y-1 px-5 py-4">
      <ToggleRow
        label="فقط کالاهای موجود"
        hint="کالاهای ناموجود نمایش داده نمی‌شوند"
        checked={filters.availableOnly}
        onChange={(availableOnly) => onPatch({ availableOnly })}
      />
      <ToggleRow
        label="فقط تخفیف‌دارها"
        hint="پیشنهادهای دارای تخفیف"
        checked={filters.discountOnly}
        onChange={(discountOnly) => onPatch({ discountOnly })}
      />
    </div>
  </div>
);

export default FilterPanel;
