import ProductRail from "../ProductRail";

// Best-rated / most-discussed products rail.
const BestSelling = ({ products = [], ...rest }) => {
  const sorted = [...products].sort(
    (a, b) => b.rating - a.rating || b.commentCount - a.commentCount,
  );
  return <ProductRail title="پرفروش‌ترین‌ها" description="محصولاتی که مشتریان بیشتر پسندیده‌اند" products={sorted} {...rest} />;
};

export default BestSelling;
