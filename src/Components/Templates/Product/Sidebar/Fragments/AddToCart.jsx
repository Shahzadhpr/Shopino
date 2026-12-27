import { FaCartPlus } from "react-icons/fa6";

// Add-to-cart button; disabled with a clear label when the offer is out of stock.
const AddToCart = ({ disabled = false, onAdd }) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onAdd}
    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-700"
  >
    <FaCartPlus aria-hidden="true" />
    {disabled ? "ناموجود" : "افزودن به سبد خرید"}
  </button>
);

export default AddToCart;
