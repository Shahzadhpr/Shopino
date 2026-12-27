import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import CartContext from "./cartContext";
import { calculateInvoice, clampQuantity, normalizeCartItem } from "@/services/cart.service";
import { resolveCartSnapshot } from "@/services/catalog.service";
import {
  addGuestCartItem,
  clearGuestCart,
  readGuestCart,
  writeGuestCart,
} from "@/lib/cartStorage";

// Cart state for the demo: fully local, persisted in localStorage.
// Stored items are revalidated against the sample catalog on every load,
// so unknown products, stale prices and sold-out offers never check out.
const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Rebuild cart lines from storage with fresh catalog price/stock data.
  const loadLocalCart = useCallback(() => {
    const stored = readGuestCart();
    const fresh = stored
      .map((item) => {
        const snapshot = resolveCartSnapshot(item.productId, item.sellerId);
        if (!snapshot || snapshot.stock <= 0) return null;
        return normalizeCartItem({ ...item, snapshot });
      })
      .filter(Boolean);
    // Persist the cleaned cart so dropped/clamped lines stay dropped.
    writeGuestCart(
      fresh.map((item) => ({
        productId: item.productId,
        sellerId: item.sellerId,
        quantity: item.quantity,
        snapshot: {
          name: item.name,
          image: item.image,
          price: item.price,
          discount: item.discount,
          stock: item.stock,
          sellerName: item.sellerName,
        },
      })),
    );
    return fresh;
  }, []);

  useEffect(() => {
    setItems(loadLocalCart());
    setIsLoading(false);
  }, [loadLocalCart]);

  // Persist cart lines after every local mutation.
  const persist = useCallback((nextItems) => {
    writeGuestCart(
      nextItems.map((item) => ({
        productId: item.productId,
        sellerId: item.sellerId,
        quantity: item.quantity,
        snapshot: {
          name: item.name,
          image: item.image,
          price: item.price,
          discount: item.discount,
          stock: item.stock,
          sellerName: item.sellerName,
        },
      })),
    );
  }, []);

  // Add a product offer to the cart, capped by the seller stock.
  const addItem = useCallback(
    (product, offer, quantity = 1) => {
      if (!product?.id || !offer?.sellerId) return false;
      if (offer.stock <= 0) {
        toast.error("این کالا از این فروشنده ناموجود است");
        return false;
      }
      const existing = items.find(
        (item) => item.productId === product.id && item.sellerId === offer.sellerId,
      );
      const wanted = clampQuantity(quantity, offer.stock);
      if (existing && existing.quantity + wanted > offer.stock) {
        toast.warning("حداکثر موجودی این فروشنده همین تعداد است");
      }
      const stored = addGuestCartItem(readGuestCart(), {
        productId: product.id,
        sellerId: offer.sellerId,
        quantity: wanted,
        snapshot: {
          name: product.name,
          image: product.image,
          price: offer.price,
          discount: product.discount,
          stock: offer.stock,
          sellerName: offer.sellerName,
        },
      });
      writeGuestCart(stored);
      setItems(loadLocalCart());
      toast.success("به سبد خرید اضافه شد");
      return true;
    },
    [items, loadLocalCart],
  );

  // Change one item's quantity, capped by the seller stock.
  const updateQuantity = useCallback(
    (item, quantity) => {
      const next = clampQuantity(quantity, item.stock);
      if (quantity > item.stock && item.stock > 0) {
        toast.warning("حداکثر موجودی این فروشنده همین تعداد است");
      }
      setItems((previous) => {
        const updated = previous.map((entry) =>
          entry.key === item.key ? { ...entry, quantity: next } : entry,
        );
        persist(updated);
        return updated;
      });
    },
    [persist],
  );

  // Remove one item from the cart.
  const removeItem = useCallback(
    (item) => {
      setItems((previous) => {
        const updated = previous.filter((entry) => entry.key !== item.key);
        persist(updated);
        return updated;
      });
      toast.success("از سبد خرید حذف شد");
    },
    [persist],
  );

  // Clear the whole cart (after checkout or by the shopper's choice).
  const clearCart = useCallback(
    ({ silent = false } = {}) => {
      clearGuestCart();
      setItems([]);
      if (!silent) toast.success("سبد خرید پاک شد");
    },
    [],
  );

  // Re-read the cart from local storage with fresh catalog data.
  const refreshCart = useCallback(() => {
    setItems(loadLocalCart());
  }, [loadLocalCart]);

  const invoice = useMemo(() => calculateInvoice(items), [items]);

  const value = useMemo(
    () => ({
      items,
      invoice,
      count: invoice.count,
      isLoading,
      isGuest: true,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      refreshCart,
    }),
    [items, invoice, isLoading, addItem, updateQuantity, removeItem, clearCart, refreshCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
