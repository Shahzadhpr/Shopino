import { describe, expect, it } from "vitest";
import { addGuestCartItem, readGuestCart, writeGuestCart } from "./cartStorage";

// Guest cart storage must survive corrupt data and respect stock caps.
describe("guest cart storage", () => {
  it("round-trips items and tolerates corrupt JSON", () => {
    const store = new Map();
    const storage = {
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => store.set(key, value),
      removeItem: (key) => store.delete(key),
    };
    writeGuestCart([{ productId: "p1", sellerId: "s1", quantity: 2 }], storage);
    expect(readGuestCart(storage)).toHaveLength(1);
    store.set("shopino-guest-cart-v1", "{broken");
    expect(readGuestCart(storage)).toEqual([]);
  });

  it("caps merged quantity at seller stock", () => {
    const item = {
      productId: "p1",
      sellerId: "s1",
      quantity: 2,
      snapshot: { stock: 3 },
    };
    const once = addGuestCartItem([], item);
    const twice = addGuestCartItem(once, item);
    expect(twice).toHaveLength(1);
    expect(twice[0].quantity).toBe(3);
  });
});
