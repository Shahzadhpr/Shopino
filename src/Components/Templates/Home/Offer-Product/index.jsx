import ProductRail from "../ProductRail";

// Amazing-offer rail on an inverted promo panel; hidden when nothing is on offer.
const OfferProducts = ({ products = [], isLoading, ...rest }) => {
  if (!isLoading && !products.length) return null;
  return (
    <ProductRail
      autoplay
      id="offers"
      variant="promo"
      title="منتخب فروشگاه؛ پیشنهادهای شگفت‌انگیز"
      description="بیشترین تخفیف‌های امروز، فقط تا پایان شب"
      href="/products?sort=discount&discount=1"
      products={products}
      isLoading={isLoading}
      {...rest}
    />
  );
};

export default OfferProducts;
