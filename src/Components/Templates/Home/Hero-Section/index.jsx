import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import SliderButtons from "./Fragments/SliderButtons";

const HeroSection = () => {
  return (
    <section className="relative w-full h-[400px] mt-15">
      <Swiper
        loop
        modules={[Autoplay, Navigation]}
        autoplay={{
          delay: 1500,
          disableOnInteraction: false,
        }}
        speed={800}
        className="h-[400px]"
      >
        <SwiperSlide>
          <div className="w-full h-full">
            <img
              src="/assets/static/banner/banner1.png"
              alt="banner-1"
              className="w-full h-full object-cover size-full"
            />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="w-full h-full">
            <img
              src="/assets/static/banner/banner2.png"
              alt="banner-2"
              className="w-full h-full object-cover size-full"
            />
          </div>
        </SwiperSlide>

        <SliderButtons/>
      </Swiper>
    </section>
  );
};

export default HeroSection;