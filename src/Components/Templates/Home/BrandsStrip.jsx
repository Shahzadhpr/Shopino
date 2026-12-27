import { Link } from "react-router";
import { TbArrowLeft } from "react-icons/tb";
import SectionTitle from "@/Components/Common/SectionTitle";
import { SAMPLE_BRANDS } from "@/data/sampleCatalog";
import { toFa } from "@/lib/format";

// Popular brands: monogram tile, name, product count and a dotted leader.
const BrandsStrip = ({ products = [] }) => {
  const countFor = (brand) => products.filter((p) => p.brand === brand.nameFa).length;
  return (
    <section className="container my-14" aria-label="برندهای محبوب">
      <SectionTitle text="برندهای محبوب" description="برندهایی که خریداران شاپینو بیشتر انتخاب می‌کنند" href="/products" linkText="همه محصولات" />
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {SAMPLE_BRANDS.map((brand) => (
          <li key={brand.id}>
            <Link
              to={`/products?brand=${encodeURIComponent(brand.nameFa)}`}
              className="group flex h-full flex-col gap-3 rounded-3xl border border-line bg-surface p-4 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card"
            >
              <span className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-ink text-sm font-bold tracking-wide text-white" dir="ltr">
                  {brand.nameEn.slice(0, 2).toUpperCase()}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-brand-700">{brand.nameFa}</span>
                  <span className="block text-[11px] tracking-wide text-muted" dir="ltr">
                    {brand.nameEn}
                  </span>
                </span>
              </span>
              <span className="mt-auto flex items-center gap-2 text-xs text-muted">
                <span>{toFa(countFor(brand))} کالا</span>
                <span className="h-px flex-1 border-t border-dotted border-line" aria-hidden="true" />
                <span className="flex size-7 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition-transform duration-300 group-hover:-translate-x-0.5">
                  <TbArrowLeft aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BrandsStrip;
