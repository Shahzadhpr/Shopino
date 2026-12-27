// Guest cart persistence shared by the product page and the cart service.
export const GUEST_CART_KEY = "shopino-guest-cart-v1";

// Read guest items from storage; corrupt data degrades to an empty cart.
export const readGuestCart = (storage = globalThis.localStorage) => {
  try {
    const parsed = JSON.parse(storage?.getItem(GUEST_CART_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => item && item.productId && item.sellerId && Number(item.quantity) > 0,
    );
  } catch {
    return [];
  }
};

// Persist guest items; storage failures (private mode) are non-fatal.
export const writeGuestCart = (items, storage = globalThis.localStorage) => {
  try {
    storage?.setItem(GUEST_CART_KEY, JSON.stringify(items));
  } catch {
    // The in-memory cart still works for this session.
  }
};

// Drop the guest cart after it has been merged into the server cart.
export const clearGuestCart = (storage = globalThis.localStorage) => {
  try {
    storage?.removeItem(GUEST_CART_KEY);
  } catch {
    // Nothing else to do; stale items are re-validated on next read.
  }
};

// Add (or top up) one guest item, never exceeding the seller stock.
export const addGuestCartItem = (items, next) => {
  const stock = Number(next.snapshot?.stock) || 0;
  const wanted = Math.max(1, Number(next.quantity) || 1);
  const existing = items.find(
    (item) => item.productId === next.productId && item.sellerId === next.sellerId,
  );
  if (!existing) {
    const quantity = stock > 0 ? Math.min(wanted, stock) : wanted;
    return [...items, { ...next, quantity }];
  }
  const merged = existing.quantity + wanted;
  const quantity = stock > 0 ? Math.min(merged, stock) : merged;
  return items.map((item) =>
    item === existing ? { ...item, quantity, snapshot: next.snapshot } : item,
  );
};
