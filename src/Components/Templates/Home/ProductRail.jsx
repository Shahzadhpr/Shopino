import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";
import "swiper/css";
import ProductCard from "@/Components/Common/Cards/ProductCard";
import SectionTitle from "@/Components/Common/SectionTitle";
import { ProductRailSkeleton } from "@/Components/Common/Skeleton";
import useSwiper from "@/lib/Hooks/useSwiper";

// Shared home product rail; the promo variant renders an inverted panel.
const ProductRail = ({ title, description, href, products = [], isLoading, error, onRetry, id, variant, autoplay = false }) => {
  const { onSwiper, slidePrev, slideNext } = useSwiper();
  const isPromo = variant === "promo";
  const arrowClass = isPromo
    ? "flex size-10 items-center justify-center rounded-full bg-white text-xl text-brand-800 shadow-soft transition-colors hover:bg-brand-50"
    : "flex size-10 items-center justify-center rounded-full border border-line bg-surface text-xl text-brand-700 shadow-soft transition-colors hover:border-brand-300 hover:bg-brand-50";

  const body = (
    <>
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          {isPromo ? (
            <div className="flex items-center gap-4">
              <div className="min-w-0">
                <h2 className="flex items-center gap-2.5 text-xl font-bold text-white sm:text-2xl">
                  <span className="h-7 w-1.5 rounded-full bg-accent-400" aria-hidden="true" />
                  {title}
                </h2>
                {description ? <p className="mt-2 text-sm text-white/75">{description}</p> : null}
              </div>
              {href ? (
                <Link
                  to={href}
                  className="group mr-auto flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-[13px] font-bold text-brand-800 shadow-soft transition-all duration-300 hover:bg-accent-500 hover:text-white active:scale-[0.98] sm:mr-0"
                >
                  مشاهده همه
                  <span
                    aria-hidden="true"
                    className="flex size-8 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition-all duration-300 group-hover:-translate-x-0.5 group-hover:bg-white/25 group-hover:text-white"
                  >
                    <TbChevronLeft className="text-base" />
                  </span>
                </Link>
              ) : null}
            </div>
          ) : (
            <SectionTitle text={title} description={description} href={href} />
          )}
        </div>
        {products.length > 1 ? (
          <div className="mt-1 hidden shrink-0 gap-2 sm:flex">
            <button type="button" aria-label="قبلی" onClick={slidePrev} className={arrowClass}>
              <TbChevronRight aria-hidden="true" />
            </button>
            <button type="button" aria-label="بعدی" onClick={slideNext} className={arrowClass}>
              <TbChevronLeft aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>

      <div className="mt-6">
        {isLoading ? (
          <ProductRailSkeleton />
        ) : error ? (
          <div className="rounded-2xl border border-accent-200 bg-accent-50 p-6 text-center text-sm text-accent-700">
            <p>دریافت محصولات ناموفق بود.</p>
            {onRetry ? (
              <button type="button" onClick={onRetry} className="mt-3 rounded-full bg-brand-600 px-5 py-2 font-bold text-white">
                تلاش دوباره
              </button>
            ) : null}
          </div>
        ) : products.length ? (
          <Swiper
            onSwiper={onSwiper}
            modules={autoplay ? [Autoplay] : []}
            loop={autoplay && products.length > 4}
            slidesPerGroup={1}
            speed={650}
            autoplay={
              autoplay
                ? { delay: 2800, disableOnInteraction: false, pauseOnMouseEnter: true }
                : false
            }
            onTouchStart={(swiper) => swiper.autoplay?.stop()}
            onTouchEnd={(swiper) => {
              if (autoplay) window.setTimeout(() => swiper.autoplay?.start(), 1600);
            }}
            spaceBetween={16}
            slidesPerView={1.35}
            breakpoints={{ 576: { slidesPerView: 2.3 }, 768: { slidesPerView: 3.3 }, 992: { slidesPerView: 4.3 }, 1200: { slidesPerView: 5 } }}
            className="!pb-3"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id} className="!h-auto">
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <p className="rounded-2xl border border-line bg-surface p-6 text-center text-sm text-muted">
            هنوز محصولی در این بخش ثبت نشده است.
          </p>
        )}
      </div>
    </>
  );

  if (isPromo) {
    return (
      <section id={id} className="container my-14 scroll-mt-36" aria-label={title}>
        <div className="relative overflow-hidden rounded-[32px] bg-linear-to-l from-ink via-brand-800 to-accent-600 p-5 shadow-card sm:p-7">
          <div className="absolute -top-24 -left-16 size-72 rounded-full bg-white/10" aria-hidden="true" />
          <div className="absolute -right-20 -bottom-32 size-80 rounded-full border-[26px] border-white/10" aria-hidden="true" />
          <svg className="absolute bottom-4 left-6 hidden opacity-20 lg:block" width="150" height="110" viewBox="0 0 150 110" aria-hidden="true">
            <rect x="18" y="34" width="72" height="58" rx="14" fill="none" stroke="#ffffff" strokeWidth="5" />
            <path d="M18 52 h72 M54 34 v58" stroke="#ffffff" strokeWidth="5" />
            <circle cx="118" cy="76" r="24" fill="none" stroke="#ffffff" strokeWidth="5" />
            <path d="M106 76 h24 M118 64 v24" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <div className="relative">{body}</div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="container my-14 scroll-mt-36" aria-label={title}>
      {body}
    </section>
  );
};

export default ProductRail;
