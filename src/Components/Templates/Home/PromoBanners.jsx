import { Link } from "react-router";
import { TbArrowLeft } from "react-icons/tb";
import ProductImage from "@/Components/Common/ProductImage";
import { SAMPLE_PROMO_BANNERS } from "@/data/sampleCatalog";

// Gradient promo image cards between the home rails.
const PromoBanners = () => (
  <section className="container my-14" aria-label="پیشنهادهای دسته‌بندی">
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {SAMPLE_PROMO_BANNERS.map((banner) => (
        <Link
          key={banner.id}
          to={banner.href}
          className="group relative block overflow-hidden rounded-[24px] shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card"
          style={{ backgroundImage: `linear-gradient(120deg, ${banner.gradient[0]}, ${banner.gradient[1]})` }}
        >
          <span className="absolute -top-14 -left-10 size-44 rounded-full bg-white/12" aria-hidden="true" />
          <span className="relative flex items-center gap-4 p-5 text-white">
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold text-white/80">{banner.eyebrow}</span>
              <span className="mt-1.5 block text-lg leading-7 font-bold">{banner.title}</span>
              <span className="mt-1 block text-xs leading-6 text-white/80">{banner.subtitle}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-ink transition-transform duration-300 group-hover:-translate-x-0.5">
                مشاهده
                <TbArrowLeft aria-hidden="true" />
              </span>
            </span>
            <ProductImage
              src={banner.image}
              alt={banner.imageAlt}
              width={1200}
              height={900}
              className="size-28 shrink-0 rounded-2xl object-cover shadow-pop transition duration-500 group-hover:scale-105 sm:size-32"
            />
          </span>
        </Link>
      ))}
    </div>
  </section>
);

export default PromoBanners;
