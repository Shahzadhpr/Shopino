import { useCallback, useRef, useState } from "react";

// Shared Swiper instance handling: prev/next controls plus active index.
const useSwiper = () => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const onSwiper = useCallback((swiper) => {
    swiperRef.current = swiper;
  }, []);

  const onSlideChange = useCallback((swiper) => {
    setActiveIndex(swiper.realIndex ?? swiper.activeIndex ?? 0);
  }, []);

  const slidePrev = useCallback(() => swiperRef.current?.slidePrev(), []);
  const slideNext = useCallback(() => swiperRef.current?.slideNext(), []);
  const slideTo = useCallback((index) => {
    const swiper = swiperRef.current;
    if (!swiper) return;
    if (swiper.params?.loop) swiper.slideToLoop(index);
    else swiper.slideTo(index);
  }, []);

  return { swiperRef, activeIndex, onSwiper, onSlideChange, slidePrev, slideNext, slideTo };
};

export default useSwiper;
