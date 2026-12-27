import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";
import "swiper/css";
import "swiper/css/pagination";
import ProductImage from "@/Components/Common/ProductImage";
import { BlockSkeleton } from "@/Components/Common/Skeleton";
import useSwiper from "@/lib/Hooks/useSwiper";
import { formatPrice } from "@/lib/format";

// Fallback banner slides used until real product images are available.
const BANNER_SLIDES = [
  { id: "banner-1", image: "/assets/static/banner/banner1.png", title: "خرید مطمئن از شاپینو", subtitle: "کالای دیجیتال با قیمت مناسب و ارسال سریع به سراسر کشور", href: "#products" },
  { id: "banner-2", image: "/assets/static/banner/banner2.png", title: "پیشنهادهای ویژه شاپینو", subtitle: "جدیدترین محصولات را همین حالا ببینید", href: "#products" },
];

// Hero Swiper: real API product images first, optimized local banners as fallback.
const HeroSection = ({ products = [], isLoading }) => {
  const { activeIndex, onSwiper, onSlideChange, slidePrev, slideNext, slideTo } = useSwiper();
  const productSlides = products.filter((p) => p.images?.length).slice(0, 5).map((p) => ({
    id: p.id,
    image: p.image,
    title: p.name,
    subtitle: p.price > 0 ? `${formatPrice(p.price)} تومان` : "مشاهده محصول",
    href: `/product/${p.id}`,
  }));
  const slides = productSlides.length ? productSlides : BANNER_SLIDES;

  if (isLoading) {
    return (
      <section className="container mt-20">
        <BlockSkeleton className="h-[320px] md:h-[420px]" />
      </section>
    );
  }

  return (
    <section className="container mt-20" aria-label="پیشنهادهای شاپینو">
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-l from-blue-700 via-blue-600 to-sky-500 shadow-xl shadow-sky-100">
        <Swiper
          modules={[Autoplay, Pagination]}
          onSwiper={onSwiper}
          onSlideChange={onSlideChange}
          loop={slides.length > 1}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          speed={700}
          className="h-[320px] md:h-[420px]"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative h-full w-full">
                <ProductImage src={slide.image} alt={slide.title} loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-70" />
                <div className="absolute inset-0 bg-linear-to-l from-blue-900/80 via-blue-800/40 to-transparent" aria-hidden="true" />
                <div className="relative flex h-full max-w-xl flex-col justify-center gap-4 p-6 text-white md:p-12">
                  <span className="w-max rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">فروشگاه اینترنتی شاپینو</span>
                  <h1 className="line-clamp-2 text-3xl font-black leading-tight md:text-5xl">{slide.title}</h1>
                  <p className="text-sm text-sky-100 md:text-base">{slide.subtitle}</p>
                  <Link to={slide.href} className="w-max rounded-xl bg-white px-5 py-2.5 text-sm font-black text-blue-700 shadow hover:bg-sky-50">
                    مشاهده و خرید
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {slides.length > 1 ? (
          <>
            <div className="absolute bottom-5 left-5 z-10 flex gap-2">
              <button type="button" aria-label="اسلاید قبلی" onClick={slidePrev} className="flex size-10 items-center justify-center rounded-full bg-white/90 text-xl text-blue-700 shadow">
                <BiChevronRight aria-hidden="true" />
              </button>
              <button type="button" aria-label="اسلاید بعدی" onClick={slideNext} className="flex size-10 items-center justify-center rounded-full bg-white/90 text-xl text-blue-700 shadow">
                <BiChevronLeft aria-hidden="true" />
              </button>
            </div>
            <div className="absolute bottom-7 right-6 z-10 flex gap-1.5 md:right-12">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`اسلاید ${index + 1}`}
                  onClick={() => slideTo(index)}
                  className={`h-2 rounded-full duration-300 ${activeIndex === index ? "w-7 bg-white" : "w-2 bg-white/50"}`}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
};

export default HeroSection;
