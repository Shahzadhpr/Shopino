import { describe, expect, it } from "vitest";
import { SAMPLE_PRODUCTS } from "@/data/sampleCatalog";
import { PANEL_MONTHS, PANEL_ORDERS, PANEL_SELLERS, PANEL_USERS } from "@/data/samplePanels";
import {
  buyerOrders,
  computeAdminStats,
  filterRows,
  nextOrderStatus,
  normalizeDemoRole,
  sanitizePlainText,
  sellerOrders,
  sellerProductRows,
  validateAddress,
  validateSellerProduct,
  validateSellerRegistration,
} from "./panelData";

describe("panel sample data", () => {
  it("order totals match catalog offer prices and ids resolve", () => {
    for (const order of PANEL_ORDERS) {
      const sum = order.items.reduce((total, item) => total + item.price * item.quantity, 0);
      expect(order.total).toBe(sum);
      for (const item of order.items) {
        expect(SAMPLE_PRODUCTS.some((product) => product.id === item.productId)).toBe(true);
        expect(item.price).toBeGreaterThan(0);
      }
    }
  });

  it("has pending sellers for approval and a demo seller with products", () => {
    expect(PANEL_SELLERS.filter((seller) => seller.status === "pending").length).toBeGreaterThanOrEqual(3);
    expect(sellerProductRows("seller-techland").length).toBeGreaterThanOrEqual(10);
    expect(sellerOrders("seller-techland", PANEL_ORDERS).length).toBeGreaterThanOrEqual(4);
    expect(buyerOrders("user-sara", PANEL_ORDERS).length).toBeGreaterThanOrEqual(4);
  });
});

describe("panel helpers", () => {
  it("computes admin stats from the sample collections", () => {
    const stats = computeAdminStats({
      products: SAMPLE_PRODUCTS,
      orders: PANEL_ORDERS,
      users: PANEL_USERS,
      sellers: PANEL_SELLERS,
      months: PANEL_MONTHS,
    });
    expect(stats.products).toBe(SAMPLE_PRODUCTS.length);
    expect(stats.sales).toBeGreaterThan(0);
    expect(stats.pendingSellers).toBe(3);
  });

  it("whitelists demo roles and advances order status safely", () => {
    expect(normalizeDemoRole("admin")).toBe("admin");
    expect(normalizeDemoRole("<script>")).toBe("buyer");
    expect(nextOrderStatus("pending")).toBe("processing");
    expect(nextOrderStatus("delivered")).toBeNull();
  });

  it("filters rows by plain-text fields", () => {
    expect(filterRows(PANEL_SELLERS, "تک‌لند", ["name", "city"])).toHaveLength(1);
    expect(filterRows(PANEL_SELLERS, "", ["name"])).toHaveLength(PANEL_SELLERS.length);
  });
});

describe("panel form validation", () => {
  it("strips markup from plain-text fields", () => {
    expect(sanitizePlainText('<img src=x onerror="1">فروشگاه')).not.toContain("<");
  });

  it("validates seller registration incl. Persian-digit phone", () => {
    const ok = { shopName: "کتاب‌لند", owner: "مهرنوش کتابی", phone: "۰۹۱۲۳۴۵۶۷۸۹", city: "تهران", category: "کتاب", sellerType: "شخص حقیقی", email: "shop@example.ir", address: "تهران، خیابان نمونه، پلاک ۱۲", description: "فروشگاه کتاب با ارسال سریع در تهران و شهرستان‌ها", documents: { nationalCard: "card.jpg", businessLicense: "license.pdf" }, accepted: true };
    expect(validateSellerRegistration(ok)).toEqual({});
    expect(validateSellerRegistration({ ...ok, phone: "123", accepted: false })).toHaveProperty("phone");
    expect(validateSellerRegistration({ ...ok, accepted: false })).toHaveProperty("accepted");
  });

  it("validates seller product and address forms", () => {
    expect(validateSellerProduct({ name: "هدفون نمونه", price: "۲۵۰۰۰۰۰", stock: "5", categoryId: "cat-audio" })).toEqual({});
    expect(validateSellerProduct({ name: "x", price: "10", stock: "-1", categoryId: "" })).toHaveProperty("price");
    expect(validateAddress({ title: "خانه", city: "تهران", address: "خیابان نمونه پلاک ۱۲", postalCode: "۱۱۱۱۱۱۱۱۱۱" })).toEqual({});
    expect(validateAddress({ title: "خانه", city: "تهران", address: "کوتاه", postalCode: "123" })).toHaveProperty("postalCode");
  });
});
