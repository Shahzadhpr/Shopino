import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";
import "swiper/css";
import ProductCard from "@/Components/Common/Cards/ProductCard";
import SectionTitle from "@/Components/Common/SectionTitle";
import { ProductRailSkeleton } from "@/Components/Common/Skeleton";
import useSwiper from "@/lib/Hooks/useSwiper";

// Shared home product rail: Swiper list with skeleton, empty and error states.
const ProductRail = ({ title, description, products = [], isLoading, error, onRetry, id }) => {
  const { onSwiper, slidePrev, slideNext } = useSwiper();
  return (
    <section id={id} className="container my-12 scroll-mt-24">
      <div className="flex items-end justify-between gap-4">
        <SectionTitle text={title} description={description} />
        {products.length > 1 ? (
          <div className="flex shrink-0 gap-2">
            <button type="button" aria-label="قبلی" onClick={slidePrev} className="flex size-10 items-center justify-center rounded-full border border-sky-200 bg-white text-xl text-blue-600 hover:bg-sky-50">
              <BiChevronRight aria-hidden="true" />
            </button>
            <button type="button" aria-label="بعدی" onClick={slideNext} className="flex size-10 items-center justify-center rounded-full border border-sky-200 bg-white text-xl text-blue-600 hover:bg-sky-50">
              <BiChevronLeft aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
      <div className="mt-6">
        {isLoading ? (
          <ProductRailSkeleton />
        ) : error ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center text-sm text-red-600">
            <p>دریافت محصولات ناموفق بود.</p>
            {onRetry ? (
              <button type="button" onClick={onRetry} className="mt-3 rounded-lg bg-blue-600 px-4 py-2 font-bold text-white">
                تلاش دوباره
              </button>
            ) : null}
          </div>
        ) : products.length ? (
          <Swiper
            modules={[Autoplay]}
            onSwiper={onSwiper}
            spaceBetween={16}
            slidesPerView={1.4}
            breakpoints={{ 576: { slidesPerView: 2.4 }, 768: { slidesPerView: 3.4 }, 992: { slidesPerView: 4.4 }, 1200: { slidesPerView: 5 } }}
            className="!pb-2"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id} className="!h-auto">
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <p className="rounded-2xl border border-sky-100 bg-sky-50/50 p-6 text-center text-sm text-slate-500">
            هنوز محصولی در این بخش ثبت نشده است.
          </p>
        )}
      </div>
    </section>
  );
};

export default ProductRail;
