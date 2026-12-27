import { describe, expect, it } from "vitest";
import { normalizeCategory, normalizeProduct } from "./catalog.service";

// Normalizers must survive both list and detail payload shapes.
describe("normalizeProduct", () => {
  it("picks the cheapest seller price and sums stock", () => {
    const product = normalizeProduct({
      _id: "p1",
      name: "گوشی",
      images: ["a.jpg"],
      sellers: [
        { seller: "s1", price: 200, stock: 3 },
        { seller: { _id: "s2", name: "فروشگاه" }, price: 150, stock: 2 },
      ],
      averageRating: 4.5,
    });
    expect(product.price).toBe(150);
    expect(product.stock).toBe(5);
    expect(product.sellers[1].sellerName).toBe("فروشگاه");
    expect(product.rating).toBe(4.5);
  });

  it("returns null for non-objects and defaults safely", () => {
    expect(normalizeProduct(null)).toBeNull();
    const empty = normalizeProduct({});
    expect(empty.price).toBe(0);
    expect(empty.sellers).toEqual([]);
  });
});

describe("normalizeCategory", () => {
  it("recurses into sub and leaf categories", () => {
    const tree = normalizeCategory({
      _id: "c1",
      title: "موبایل",
      subCategories: [{ _id: "c2", title: "گوشی", subCategories: [{ _id: "c3", title: "آیفون" }] }],
    });
    expect(tree.subCategories[0].subCategories[0].title).toBe("آیفون");
  });
});
