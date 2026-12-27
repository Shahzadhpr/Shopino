import { TbBolt, TbShoppingCartPlus } from "react-icons/tb";

// Add-to-cart + buy-now pill actions; disabled when the offer is sold out.
const AddToCart = ({ disabled = false, onAdd, onBuyNow }) => (
  <div className="space-y-2">
    <button
      type="button"
      disabled={disabled}
      onClick={onAdd}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-600 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-700 disabled:bg-line disabled:text-muted"
    >
      <TbShoppingCartPlus className="text-lg" aria-hidden="true" />
      {disabled ? "ناموجود" : "افزودن به سبد خرید"}
    </button>
    {!disabled ? (
      <button
        type="button"
        onClick={onBuyNow}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-accent-200 bg-accent-50 text-sm font-semibold text-accent-700 transition-colors hover:border-accent-400 hover:bg-accent-100"
      >
        <TbBolt className="text-lg" aria-hidden="true" />
        خرید فوری
      </button>
    ) : null}
  </div>
);

export default AddToCart;
