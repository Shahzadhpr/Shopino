import ProductRail from "../ProductRail";

// Newest products rail (API order is newest-first).
const LatestProducts = (props) => (
  <ProductRail id="products" title="جدیدترین محصولات" description="تازه‌ترین کالاهای ثبت‌شده در شاپینو" {...props} />
);

export default LatestProducts;
