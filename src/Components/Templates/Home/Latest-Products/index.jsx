import ProductRail from "../ProductRail";

// Newest products rail, sorted by creation date in the service.
const LatestProducts = (props) => (
  <ProductRail id="products" title="جدیدترین محصولات" description="تازه‌ترین کالاهای ثبت‌شده در شاپینو" href="/?sort=newest#products" {...props} />
);

export default LatestProducts;
