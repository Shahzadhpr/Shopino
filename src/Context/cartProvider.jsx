import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { useAuthContext } from "./useAuthContext";
import CartContext from "./cartContext";
import {
  addToServerCart,
  calculateInvoice,
  clampQuantity,
  getServerCart,
  mergeGuestCart,
  normalizeCartItem,
  removeServerCartItem,
  updateServerCartItem,
} from "@/services/cart.service";
import {
  addGuestCartItem,
  clearGuestCart,
  readGuestCart,
  writeGuestCart,
} from "@/lib/cartStorage";

// Cart state: guest items in localStorage, server cart once logged in.
// Nested inside AuthProvider so login can merge the guest cart server-side.
const CartProvider = ({ children }) => {
  const { user, isLoading: authLoading } = useAuthContext();
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const mergedForRef = useRef(null);
  const userId = user?._id ?? user?.id ?? user?.phone ?? null;

  // Load guest items locally, or merge + fetch the server cart after login.
  useEffect(() => {
    if (authLoading) return undefined;
    let cancelled = false;

    const load = async () => {
      setIsLoading(true);
      if (!user) {
        mergedForRef.current = null;
        if (!cancelled) {
          setItems(readGuestCart().map(normalizeCartItem).filter(Boolean));
          setIsLoading(false);
        }
        return;
      }
      try {
        const guestItems = readGuestCart();
        if (guestItems.length && mergedForRef.current !== userId) {
          mergedForRef.current = userId;
          const { failed } = await mergeGuestCart(guestItems);
          if (failed.length) {
            // Keep only the items the server rejected; never lose them silently.
            writeGuestCart(failed);
            toast.warning("بخشی از سبد مهمان به حساب شما منتقل نشد");
          } else {
            clearGuestCart();
            toast.success("سبد خرید شما به حساب کاربری منتقل شد");
          }
        }
        const serverItems = await getServerCart();
        if (!cancelled) setItems(serverItems);
      } catch (err) {
        if (!cancelled) {
          toast.error(err.message || "دریافت سبد خرید ناموفق بود");
          setItems(readGuestCart().map(normalizeCartItem).filter(Boolean));
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [authLoading, user, userId]);

  // Persist guest items after every local mutation.
  const persistGuest = useCallback((nextItems) => {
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

  // Refresh from the server, preferring a cart returned by the mutation.
  const syncServer = useCallback(async (returnedItems) => {
    setItems(returnedItems ?? (await getServerCart()));
  }, []);

  // Add a product offer to the cart with Sonner feedback.
  const addItem = useCallback(
    async (product, offer, quantity = 1) => {
      if (!product?.id || !offer?.sellerId) return false;
      if (offer.stock <= 0) {
        toast.error("این کالا از این فروشنده ناموجود است");
        return false;
      }
      const wanted = clampQuantity(quantity, offer.stock);
      try {
        if (user) {
          const returned = await addToServerCart({
            productId: product.id,
            sellerId: offer.sellerId,
            quantity: wanted,
          });
          await syncServer(returned);
        } else {
          const guestItems = addGuestCartItem(readGuestCart(), {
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
          writeGuestCart(guestItems);
          setItems(guestItems.map(normalizeCartItem).filter(Boolean));
        }
        toast.success("به سبد خرید اضافه شد");
        return true;
      } catch (err) {
        toast.error(err.message || "افزودن به سبد خرید ناموفق بود");
        return false;
      }
    },
    [user, syncServer],
  );

  // Change one item's quantity, capped by the seller stock.
  const updateQuantity = useCallback(
    async (item, quantity) => {
      const next = clampQuantity(quantity, item.stock);
      if (quantity > item.stock && item.stock > 0) {
        toast.warning("حداکثر موجودی این فروشنده همین تعداد است");
      }
      try {
        if (user) {
          const returned = await updateServerCartItem({
            productId: item.productId,
            sellerId: item.sellerId,
            quantity: next,
          });
          await syncServer(returned);
        } else {
          setItems((previous) => {
            const updated = previous.map((entry) =>
              entry.key === item.key ? { ...entry, quantity: next } : entry,
            );
            persistGuest(updated);
            return updated;
          });
        }
      } catch (err) {
        toast.error(err.message || "به‌روزرسانی سبد خرید ناموفق بود");
      }
    },
    [user, persistGuest, syncServer],
  );

  // Remove one item from the cart.
  const removeItem = useCallback(
    async (item) => {
      try {
        if (user) {
          const returned = await removeServerCartItem({
            productId: item.productId,
            sellerId: item.sellerId,
          });
          await syncServer(returned);
        } else {
          setItems((previous) => {
            const updated = previous.filter((entry) => entry.key !== item.key);
            persistGuest(updated);
            return updated;
          });
        }
        toast.success("از سبد خرید حذف شد");
      } catch (err) {
        toast.error(err.message || "حذف از سبد خرید ناموفق بود");
      }
    },
    [user, persistGuest, syncServer],
  );

  // Clear the whole cart (server items are removed one by one).
  const clearCart = useCallback(async () => {
    try {
      if (user) {
        for (const item of items) {
          await removeServerCartItem({ productId: item.productId, sellerId: item.sellerId });
        }
        setItems(await getServerCart());
      } else {
        clearGuestCart();
        setItems([]);
      }
      toast.success("سبد خرید پاک شد");
    } catch (err) {
      toast.error(err.message || "پاک‌سازی سبد خرید ناموفق بود");
    }
  }, [user, items]);

  // Re-read the cart (e.g. after checkout) from its current source.
  const refreshCart = useCallback(async () => {
    if (user) {
      try {
        setItems(await getServerCart());
      } catch {
        // Keep the current view; the next mutation will resync.
      }
    } else {
      setItems(readGuestCart().map(normalizeCartItem).filter(Boolean));
    }
  }, [user]);

  const invoice = useMemo(() => calculateInvoice(items), [items]);

  const value = useMemo(
    () => ({
      items,
      invoice,
      count: invoice.count,
      isLoading,
      isGuest: !user,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      refreshCart,
    }),
    [items, invoice, isLoading, user, addItem, updateQuantity, removeItem, clearCart, refreshCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
