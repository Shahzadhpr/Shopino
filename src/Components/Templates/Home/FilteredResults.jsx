import { Link } from "react-router";
import { TbSearchOff, TbX } from "react-icons/tb";
import ProductCard from "@/Components/Common/Cards/ProductCard";
import SectionTitle from "@/Components/Common/SectionTitle";
import { ProductRailSkeleton } from "@/Components/Common/Skeleton";
import { toFa } from "@/lib/format";

// Filtered product grid shown when a category/search query is in the URL.
const FilteredResults = ({ title, products = [], isLoading, error, onRetry }) => (
  <section id="products" className="container my-12 scroll-mt-36" aria-label={title}>
    <div className="flex items-start gap-4">
      <div className="min-w-0 flex-1">
        <SectionTitle
          text={title}
          description={isLoading ? "در حال دریافت محصولات…" : `${toFa(products.length)} کالا پیدا شد`}
        />
      </div>
      <Link
        to="/"
        className="mt-1 flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-bold text-accent-600 shadow-soft transition-colors hover:border-accent-300 hover:bg-accent-50"
      >
        <TbX aria-hidden="true" />
        حذف فیلتر
      </Link>
    </div>
    <div className="mt-6">
      {isLoading ? (
        <ProductRailSkeleton count={8} />
      ) : error ? (
        <div className="rounded-xl border border-accent-200 bg-accent-50 p-8 text-center text-sm text-accent-700">
          <p>دریافت محصولات ناموفق بود.</p>
          {onRetry ? (
            <button type="button" onClick={onRetry} className="mt-3 rounded-full bg-brand-600 px-5 py-2 font-bold text-white">
              تلاش دوباره
            </button>
          ) : null}
        </div>
      ) : products.length ? (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface p-10 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-brand-50 text-3xl text-brand-600">
            <TbSearchOff aria-hidden="true" />
          </span>
          <p className="font-black text-ink">محصولی پیدا نشد</p>
          <p className="max-w-sm text-sm leading-7 text-muted">
            برای این جستجو کالایی ثبت نشده است؛ عبارت دیگری را امتحان کنید یا دسته‌بندی‌ها را ببینید.
          </p>
          <Link to="/" className="mt-1 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-700">
            بازگشت به فروشگاه
          </Link>
        </div>
      )}
    </div>
  </section>
);

export default FilteredResults;
