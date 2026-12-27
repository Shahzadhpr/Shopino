import ProductRail from "../ProductRail";

// Best-selling rail, ordered by sample sales count in the service.
const BestSelling = (props) => (
  <ProductRail title="پرفروش‌ترین‌ها" description="محصولاتی که مشتریان بیشتر خریده و پسندیده‌اند" href="/?sort=bestselling#products" {...props} />
);

export default BestSelling;
