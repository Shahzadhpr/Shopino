import { describe, expect, it } from "vitest";
import { createSampleOrder } from "./orders.service";

const form = {
  fullName: "سارا محمدی",
  phone: "09123456789",
  cityId: "tehran",
  address: "خیابان ولیعصر، کوچه بهار، پلاک ۱۲، واحد ۳",
  postalCode: "1234567890",
  deliveryMethod: "standard",
  paymentMethod: "cod",
  note: "",
  coordinates: null,
};
const items = [
  {
    productId: "p-sonica-pro",
    sellerId: "seller-shopino",
    sellerName: "شاپینو",
    name: "هدفون سونیکا پرو",
    image: "/assets/products/p-sonica-pro.svg",
    price: 8690000,
    discount: 28,
    quantity: 1,
  },
];

// Sample orders price from cart items, never from user-supplied totals.
describe("createSampleOrder", () => {
  it("creates an order with invoice math and delivery details", async () => {
    const order = await createSampleOrder(form, items);
    expect(order.id).toMatch(/^SH-\d+$/);
    expect(order.isSample).toBe(true);
    expect(order.shippingAddress.city).toBe("تهران");
    expect(order.invoice.shipping).toBe(0);
    expect(order.total).toBe(order.invoice.net + order.invoice.tax);
    expect(order.items).toHaveLength(1);
  });

  it("rejects an empty cart and invalid forms with field errors", async () => {
    await expect(createSampleOrder(form, [])).rejects.toThrow();
    await expect(createSampleOrder({ ...form, phone: "1" }, items)).rejects.toMatchObject({
      fieldErrors: expect.objectContaining({ phone: expect.any(String) }),
    });
  });
});
