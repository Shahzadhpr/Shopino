import { Link } from "react-router";
import { TbStarFilled } from "react-icons/tb";
import ProductImage from "@/Components/Common/ProductImage";
import SectionTitle from "@/Components/Common/SectionTitle";
import { ProductRailSkeleton } from "@/Components/Common/Skeleton";
import { discountedPrice, formatPrice, toFa } from "@/lib/format";

// Best sellers as compact rows (thumb, name, price) like a ranked list.
const BestSelling = ({ products = [], isLoading, error, onRetry }) => (
  <section className="container my-14" aria-label="پرفروش‌ترین‌ها">
    <SectionTitle
      text="پرفروش‌ترین‌ها"
      description="محصولاتی که مشتریان بیشتر خریده و پسندیده‌اند"
      href="/?sort=bestselling#products"
    />
    <div className="mt-6">
      {isLoading ? (
        <ProductRailSkeleton count={6} />
      ) : error ? (
        <div className="rounded-2xl border border-accent-200 bg-accent-50 p-6 text-center text-sm text-accent-700">
          <p>دریافت محصولات ناموفق بود.</p>
          {onRetry ? (
            <button type="button" onClick={onRetry} className="mt-3 rounded-full bg-brand-600 px-5 py-2 font-bold text-white">
              تلاش دوباره
            </button>
          ) : null}
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2 xl:grid-cols-3">
          {products.slice(0, 6).map((product, index) => (
            <li key={product.id} className="border-b border-line/70 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0 xl:[&:nth-last-child(-n+3)]:border-b-0">
              <Link
                to={`/product/${product.id}`}
                className="group flex items-center gap-4 rounded-2xl px-2 py-3.5 transition-colors hover:bg-surface"
              >
                <span className="relative shrink-0">
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    width={1200}
                    height={900}
                    className="size-20 rounded-2xl object-cover shadow-soft transition duration-300 group-hover:scale-[1.04] sm:size-24"
                  />
                  <span className="absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full bg-ink text-xs font-bold text-white shadow-soft">
                    {toFa(index + 1)}
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 text-sm leading-6 font-semibold text-ink transition-colors group-hover:text-brand-700">
                    {product.name}
                  </span>
                  <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <TbStarFilled className="text-amber-400" aria-hidden="true" />
                      {product.rating ? product.rating.toLocaleString("fa-IR") : "بدون امتیاز"}
                    </span>
                    <span>{toFa(product.salesCount)} فروش</span>
                  </span>
                  <span className="mt-2 flex items-center gap-2">
                    {product.discount > 0 ? (
                      <span className="rounded-full bg-accent-500 px-2 py-0.5 text-[11px] font-bold text-white">
                        {toFa(product.discount)}٪
                      </span>
                    ) : null}
                    <span className="text-[15px] font-bold text-ink">
                      {formatPrice(discountedPrice(product.price, product.discount))}
                      <span className="mr-1 text-[11px] font-medium text-muted">تومان</span>
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  </section>
);

export default BestSelling;
