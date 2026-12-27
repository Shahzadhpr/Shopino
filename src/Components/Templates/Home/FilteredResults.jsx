import { TbFilterOff, TbSearchOff } from "react-icons/tb";
import ProductCard from "@/Components/Common/Cards/ProductCard";
import { ProductRailSkeleton } from "@/Components/Common/Skeleton";

// Product grid for the listing page: loading, error, empty and result states.
const FilteredResults = ({ products = [], isLoading, error, onRetry, onClear }) => {
  if (isLoading) return <ProductRailSkeleton count={8} />;
  if (error) {
    return (
      <div className="rounded-[28px] border border-accent-200 bg-accent-50 p-8 text-center text-sm text-accent-700">
        <p>دریافت محصولات ناموفق بود.</p>
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 min-h-11 rounded-full bg-brand-600 px-6 py-2.5 font-bold text-white transition-colors hover:bg-brand-700"
          >
            تلاش دوباره
          </button>
        ) : null}
      </div>
    );
  }
  if (!products.length) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-[28px] border border-dashed border-brand-200 bg-surface p-10 text-center shadow-soft">
        <span className="flex size-16 items-center justify-center rounded-full bg-brand-50 text-3xl text-brand-600">
          <TbSearchOff aria-hidden="true" />
        </span>
        <p className="text-base font-bold text-ink">محصولی با این فیلترها پیدا نشد</p>
        <p className="max-w-sm text-sm leading-7 text-muted">
          محدوده قیمت یا برندها را گسترده‌تر کنید، یا همه فیلترها را حذف کنید تا کل
          فروشگاه را ببینید.
        </p>
        {onClear ? (
          <button
            type="button"
            onClick={onClear}
            className="mt-1 flex min-h-11 items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-700"
          >
            <TbFilterOff aria-hidden="true" className="text-lg" />
            حذف همه فیلترها
          </button>
        ) : null}
      </div>
    );
  }
  return (
    <ul className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <li key={product.id} className="min-w-0">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
};

export default FilteredResults;
