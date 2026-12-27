import { useEffect } from "react";
import Checkout from "@/Components/Templates/Cart/Checkout";
import CartContent from "@/Components/Templates/Cart/Content";
import { EmptyBasket } from "@/Components/Templates/Cart/EmptyBasket";
import { useCartContext } from "@/Context/useCartContext";

// Cart page: guest (local) or user (server) items, invoice, and checkout.
const CartPage = () => {
  const { items, count, isLoading, updateQuantity, removeItem, clearCart } = useCartContext();

  useEffect(() => {
    document.title = "سبد خرید | شاپینو";
    return () => {
      document.title = "شاپینو";
    };
  }, []);

  if (isLoading) {
    return (
      <main className="container my-10 grid grid-cols-1 gap-5 lg:grid-cols-9" role="status" aria-label="در حال بارگذاری سبد خرید">
        <div className="animate-pulse space-y-4 lg:col-span-6">
          <div className="h-8 w-48 rounded-xl bg-sky-100" />
          <div className="h-52 rounded-2xl bg-sky-50" />
          <div className="h-52 rounded-2xl bg-sky-50" />
        </div>
        <div className="h-72 animate-pulse rounded-2xl bg-sky-100 lg:col-span-3" />
      </main>
    );
  }

  if (!items.length) return <EmptyBasket />;

  return (
    <main id="cart-page" className="container my-10 grid grid-cols-1 items-start gap-5 lg:grid-cols-9">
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
        <Checkout />
      </div>
    </main>
  );
};

export default CartPage;
