import SectionTitle from "@/Components/Common/SectionTitle";
import Slider from "./Slider";

// Related products rail; hidden entirely when there are none.
const RelatedProducts = ({ products = [] }) => {
  if (!products.length) return null;
  return (
    <section className="space-y-4 rounded-3xl border border-line bg-surface p-5 shadow-soft sm:p-6">
      <SectionTitle text="محصولات مرتبط" description="کالاهای هم‌دسته‌ای که خریداران دیگر هم دیده‌اند" />
      <Slider products={products} />
    </section>
  );
};

export default RelatedProducts;
