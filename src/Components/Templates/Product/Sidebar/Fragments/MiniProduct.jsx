import ProductImage from "@/Components/Common/ProductImage";

// Compact product identity at the top of the buy sidebar.
const MiniProduct = ({ product }) => (
  <article className="flex items-center gap-3">
    <div className="size-16 shrink-0 overflow-hidden rounded-xl bg-sky-50">
      <ProductImage src={product.image} alt={product.name} className="h-full w-full object-cover" />
    </div>
    <h2 className="line-clamp-2 text-sm leading-6 font-bold text-slate-800">{product.name}</h2>
  </article>
);

export default MiniProduct;
