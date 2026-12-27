import Slider from "./Slider";

// Related products section; hidden entirely when the API returns none.
const RelatedProducts = ({ products = [] }) => {
  if (!products.length) return null;
  return (
    <section className="space-y-4 rounded-2xl border border-sky-100 bg-white p-5 shadow-sm shadow-sky-50">
      <h2 className="text-lg font-black text-slate-700">محصولات مرتبط</h2>
      <Slider products={products} />
    </section>
  );
};

export default RelatedProducts;
