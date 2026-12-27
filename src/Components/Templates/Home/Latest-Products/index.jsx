import ProductRail from "../ProductRail";

// Newest products rail with one-by-one autoplay (pauses on hover/touch).
const LatestProducts = (props) => (
  <ProductRail id="products" autoplay title="جدیدترین محصولات" description="تازه‌ترین کالاهای ثبت‌شده در شاپینو" href="/?sort=newest#products" {...props} />
);

export default LatestProducts;
