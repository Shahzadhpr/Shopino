import SectionTitle from "@/Components/Common/SectionTitle";
import { SAMPLE_BRANDS } from "@/data/sampleCatalog";

// Popular brands strip: fictional wordmarks in pill tiles.
const BrandsStrip = () => (
  <section className="container my-14" aria-label="برندهای محبوب">
    <SectionTitle text="برندهای محبوب" description="برندهایی که خریداران شاپینو بیشتر انتخاب می‌کنند" />
    <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
      {SAMPLE_BRANDS.map((brand) => (
        <li
          key={brand.id}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl border border-line bg-surface px-3 py-4 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card"
        >
          <span className="text-base font-black tracking-wide text-ink-soft" dir="ltr">{brand.nameEn}</span>
          <span className="text-xs font-bold text-muted">{brand.nameFa}</span>
        </li>
      ))}
    </ul>
  </section>
);

export default BrandsStrip;
