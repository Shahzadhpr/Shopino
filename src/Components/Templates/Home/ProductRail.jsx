import { Swiper, SwiperSlide } from "swiper/react";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";
import "swiper/css";
import ProductCard from "@/Components/Common/Cards/ProductCard";
import SectionTitle from "@/Components/Common/SectionTitle";
import { ProductRailSkeleton } from "@/Components/Common/Skeleton";
import useSwiper from "@/lib/Hooks/useSwiper";

// Shared home product rail: section header, pill arrows, Swiper card list.
const ProductRail = ({ title, description, href, products = [], isLoading, error, onRetry, id }) => {
  const { onSwiper, slidePrev, slideNext } = useSwiper();
  const arrowClass =
    "flex size-10 items-center justify-center rounded-full border border-line bg-surface text-xl text-brand-700 shadow-soft transition-colors hover:border-brand-300 hover:bg-brand-50";
  return (
    <section id={id} className="container my-14 scroll-mt-36">
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <SectionTitle text={title} description={description} href={href} />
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
          <div className="rounded-xl border border-accent-200 bg-accent-50 p-6 text-center text-sm text-accent-700">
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
          <p className="rounded-xl border border-line bg-surface p-6 text-center text-sm text-muted">
            هنوز محصولی در این بخش ثبت نشده است.
          </p>
        )}
      </div>
    </section>
  );
};

export default ProductRail;
