import { describe, expect, it } from "vitest";
import {
  calculateInvoice,
  clampQuantity,
  normalizeCart,
  normalizeCartItem,
  safePaymentUrl,
} from "./cart.service";

// Cart normalization must handle guest snapshots and populated server items.
describe("normalizeCartItem", () => {
  it("normalizes a guest snapshot item", () => {
    const item = normalizeCartItem({
      productId: "p1",
      sellerId: "s1",
      quantity: 9,
      snapshot: { name: "گوشی", price: 1000, stock: 3, discount: 10, sellerName: "الف" },
    });
    expect(item.quantity).toBe(3);
    expect(item.name).toBe("گوشی");
    expect(item.key).toBe("p1:s1");
  });

  it("prefers the matching seller offer in a populated server item", () => {
    const item = normalizeCartItem({
      product: {
        _id: "p1",
        name: "گوشی",
        images: ["a.jpg"],
        discount: 0,
        sellers: [
          { seller: { _id: "s1", name: "الف" }, price: 1000, stock: 2 },
          { seller: { _id: "s2", name: "ب" }, price: 900, stock: 7 },
        ],
      },
      seller: "s2",
      quantity: 2,
    });
    expect(item.price).toBe(900);
    expect(item.sellerName).toBe("ب");
    expect(item.stock).toBe(7);
  });

  it("rejects items without product or seller ids", () => {
    expect(normalizeCartItem({ quantity: 1 })).toBeNull();
    expect(normalizeCartItem(null)).toBeNull();
  });
});

describe("normalizeCart + invoice", () => {
  it("de-duplicates by product+seller and sums quantities", () => {
    const items = normalizeCart({
      data: {
        cart: {
          items: [
            { productId: "p1", sellerId: "s1", quantity: 1, snapshot: { price: 100, stock: 5 } },
            { productId: "p1", sellerId: "s1", quantity: 2, snapshot: { price: 100, stock: 5 } },
          ],
        },
      },
    });
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(3);
  });

  it("calculates discount, 9% tax, and payable total", () => {
    const invoice = calculateInvoice([
      { price: 100000, discount: 10, quantity: 2 },
      { price: 50000, discount: 0, quantity: 1 },
    ]);
    expect(invoice.gross).toBe(250000);
    expect(invoice.discountAmount).toBe(20000);
    expect(invoice.net).toBe(230000);
    expect(invoice.tax).toBe(20700);
    expect(invoice.shipping).toBe(49000);
    expect(invoice.total).toBe(299700);
    expect(invoice.count).toBe(3);
  });

  it("ships free over the threshold and prices express/pickup", () => {
    const big = [{ price: 600000, discount: 0, quantity: 1 }];
    expect(calculateInvoice(big).shipping).toBe(0);
    expect(calculateInvoice(big, { deliveryMethod: "express" }).shipping).toBe(89000);
    expect(calculateInvoice(big, { deliveryMethod: "pickup" }).shipping).toBe(0);
    expect(calculateInvoice([]).total).toBe(0);
  });

  it("clamps quantities and only allows https payment URLs", () => {
    expect(clampQuantity(0, 5)).toBe(1);
    expect(clampQuantity(9, 4)).toBe(4);
    expect(clampQuantity(9, 0)).toBe(9);
    expect(safePaymentUrl("https://pay.example.com/x")).toBe("https://pay.example.com/x");
    expect(safePaymentUrl("http://pay.example.com/x")).toBeNull();
    expect(safePaymentUrl("javascript:alert(1)")).toBeNull();
    expect(safePaymentUrl("/relative")).toBeNull();
  });
});
