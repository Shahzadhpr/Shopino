import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import ProductCard from "@/Components/Common/Cards/ProductCard";

// Related products rail (sample products, autoplay pauses on interaction).
const Slider = ({ products = [] }) => (
  <Swiper
    modules={[Autoplay]}
    autoplay={{ delay: 2800, disableOnInteraction: false, pauseOnMouseEnter: true }}
    loop={products.length > 4}
    speed={650}
    slidesPerGroup={1}
    spaceBetween={14}
    slidesPerView={1.4}
    breakpoints={{
      576: { slidesPerView: 2.4 },
      768: { slidesPerView: 3.2 },
      992: { slidesPerView: 4 },
    }}
    className="!pb-2"
  >
    {products.map((product) => (
      <SwiperSlide key={product.id} className="!h-auto">
        <ProductCard product={product} />
      </SwiperSlide>
    ))}
  </Swiper>
);

export default Slider;
