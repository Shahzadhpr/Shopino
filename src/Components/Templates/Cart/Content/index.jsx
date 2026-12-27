import CartProduct from "./Fragments/CartProduct";
import CartTitle from "./Fragments/CartTitle";
import ClearBasket from "./Fragments/ClearBasket";

// Cart items column: heading, clear action, and the item list.
const CartContent = ({ items, count, onQuantityChange, onRemove, onClear }) => (
  <div>
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0 flex-1">
        <CartTitle productsLength={count} />
      </div>
      <ClearBasket onClear={onClear} />
    </div>
    <div className="mt-5 space-y-4">
      {items.map((item) => (
        <CartProduct
          key={item.key}
          item={item}
          onQuantityChange={onQuantityChange}
          onRemove={onRemove}
        />
      ))}
    </div>
  </div>
);

export default CartContent;
