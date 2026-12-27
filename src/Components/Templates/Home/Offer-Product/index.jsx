import ProductRail from "../ProductRail";

// Discounted products rail; hidden entirely when nothing is on offer.
const OfferProducts = ({ products = [], isLoading, ...rest }) => {
  const offers = products.filter((p) => p.discount > 0);
  if (!isLoading && !offers.length) return null;
  return <ProductRail title="محصولات پرتخفیف" description="پیشنهادهای ویژه با تخفیف فعال" products={offers} isLoading={isLoading} {...rest} />;
};

export default OfferProducts;
