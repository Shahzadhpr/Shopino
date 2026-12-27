import ProductImage from "@/Components/Common/ProductImage";

// Compact product identity at the top of the buy sidebar.
const MiniProduct = ({ product }) => (
  <article className="flex items-center gap-3">
    <div className="size-16 shrink-0 overflow-hidden rounded-2xl bg-brand-50">
      <ProductImage src={product.image} alt={product.name} className="h-full w-full object-cover" />
    </div>
    <div className="min-w-0">
      <h2 className="line-clamp-2 text-sm leading-6 font-semibold text-ink">{product.name}</h2>
      {product.brand ? <p className="mt-0.5 text-[11px] font-medium text-muted">برند {product.brand}</p> : null}
    </div>
  </article>
);

export default MiniProduct;
