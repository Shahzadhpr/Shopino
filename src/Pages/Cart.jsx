import { useEffect, useState } from "react";
import Checkout from "@/Components/Templates/Cart/Checkout";
import OrderSuccess from "@/Components/Templates/Cart/Checkout/OrderSuccess";
import CartContent from "@/Components/Templates/Cart/Content";
import { EmptyBasket } from "@/Components/Templates/Cart/EmptyBasket";
import { useCartContext } from "@/Context/useCartContext";

// Cart page: local items, invoice with tax/shipping, checkout, success.
const CartPage = () => {
  const { items, count, isLoading, updateQuantity, removeItem, clearCart } = useCartContext();
  const [placedOrder, setPlacedOrder] = useState(null);

  useEffect(() => {
    document.title = placedOrder ? "سفارش ثبت شد | شاپینو" : "سبد خرید | شاپینو";
    if (placedOrder) window.scrollTo({ top: 0, behavior: "smooth" });
    return () => {
      document.title = "شاپینو";
    };
  }, [placedOrder]);

  if (placedOrder) return <OrderSuccess order={placedOrder} />;

  if (isLoading) {
    return (
      <main className="container my-8 grid grid-cols-1 gap-5 lg:grid-cols-9" role="status" aria-label="در حال بارگذاری سبد خرید">
        <div className="animate-pulse space-y-4 lg:col-span-6">
          <div className="h-8 w-48 rounded-full bg-brand-100" />
          <div className="h-52 rounded-3xl bg-brand-50" />
          <div className="h-52 rounded-3xl bg-brand-50" />
        </div>
        <div className="h-72 animate-pulse rounded-3xl bg-brand-100 lg:col-span-3" />
      </main>
    );
  }

  if (!items.length) return <EmptyBasket />;

  return (
    <main id="cart-page" className="container my-6 grid grid-cols-1 items-start gap-6 pb-20 lg:my-8 lg:grid-cols-9 lg:pb-0">
      <section className="lg:col-span-6">
        <CartContent
          items={items}
          count={count}
          onQuantityChange={updateQuantity}
          onRemove={removeItem}
          onClear={clearCart}
        />
      </section>
      <div className="lg:col-span-3">
        <Checkout onOrderPlaced={setPlacedOrder} />
      </div>
    </main>
  );
};

export default CartPage;
