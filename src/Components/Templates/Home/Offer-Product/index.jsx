import ProductRail from "../ProductRail";

// Amazing-offer rail: highest discounts first; hidden when nothing is on offer.
const OfferProducts = ({ products = [], isLoading, ...rest }) => {
  if (!isLoading && !products.length) return null;
  return (
    <ProductRail
      id="offers"
      title="پیشنهاد شگفت‌انگیز"
      description="بیشترین تخفیف‌های امروز، فقط تا پایان شب"
      href="/?sort=discount#products"
      products={products}
      isLoading={isLoading}
      {...rest}
    />
  );
};

export default OfferProducts;
