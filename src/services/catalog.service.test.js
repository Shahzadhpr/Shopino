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

// The sample catalog service keeps the async interface a backend would expose.
import {
  getCategories,
  getProduct,
  getProducts,
  getSubCategories,
} from "./catalog.service";
import { SAMPLE_PRODUCTS } from "@/data/sampleCatalog";

describe("sample catalog service", () => {
  it("returns 8 categories each with sub-categories", async () => {
    const categories = await getCategories();
    expect(categories).toHaveLength(8);
    expect(categories.every((c) => c.subCategories.length >= 3)).toBe(true);
    expect(categories[0].image).toBe("/assets/categories/mobile.svg");
    const subs = await getSubCategories();
    expect(subs.length).toBeGreaterThanOrEqual(48);
    expect(subs.every((s) => s.parent)).toBe(true);
  });

  it("lists 50+ rich products with sellers, ratings and local images", async () => {
    const { products, pagination } = await getProducts({ limit: 100 });
    expect(products).toHaveLength(SAMPLE_PRODUCTS.length);
    expect(pagination.totalProducts).toBe(SAMPLE_PRODUCTS.length);
    for (const product of products) {
      expect(product.sellers.length).toBeGreaterThanOrEqual(2);
      expect(product.sellers[0].sellerName).toBeTruthy();
      expect(product.price).toBeGreaterThan(0);
      expect(product.rating).toBeGreaterThan(0);
      expect(product.image).toBe(`/assets/products/${product.id}.svg`);
    }
  });

  it("filters by root category, sub-category and search term", async () => {
    const byCategory = await getProducts({ category: "cat-mobile", limit: 50 });
    expect(byCategory.products).toHaveLength(8);
    expect(byCategory.products.every((p) => p.categoryId === "cat-mobile")).toBe(true);
    // Mega-menu links pass any level id through subCategory.
    const bySub = await getProducts({ subCategory: "cat-audio", limit: 50 });
    expect(bySub.products).toHaveLength(7);
    const byLeaf = await getProducts({ subCategory: "leaf-anc-headphone", limit: 50 });
    expect(byLeaf.products.map((p) => p.id)).toEqual(["p-sonica-pro"]);
    const bySearch = await getProducts({ q: "هدفون", limit: 50 });
    expect(bySearch.products.some((p) => p.id === "p-sonica-pro")).toBe(true);
    const noMatch = await getProducts({ q: "چیزی-که-نیست", limit: 50 });
    expect(noMatch.products).toEqual([]);
  });

  it("sorts by discount and paginates with totals", async () => {
    const { products } = await getProducts({ sort: "discount", limit: 50 });
    const discounts = products.map((p) => p.discount);
    expect(discounts).toEqual([...discounts].sort((a, b) => b - a));
    const page2 = await getProducts({ page: 2, limit: 10 });
    expect(page2.products).toHaveLength(10);
    expect(page2.pagination.totalPages).toBe(6);
  });

  it("has products in every root, sub and leaf (no empty categories)", async () => {
    const categories = await getCategories();
    const { products } = await getProducts({ limit: 100 });
    expect(products.length).toBeGreaterThanOrEqual(48);
    for (const category of categories) {
      expect(category.subCategories.length).toBeGreaterThanOrEqual(3);
      expect(products.some((p) => p.categoryPathIds.includes(category.id))).toBe(true);
      for (const sub of category.subCategories) {
        expect(sub.subCategories.length).toBeGreaterThanOrEqual(2);
        expect(products.some((p) => p.categoryPathIds.includes(sub.id))).toBe(true);
        for (const leaf of sub.subCategories) {
          expect(products.some((p) => p.subCategoryId === leaf.id)).toBe(true);
        }
      }
    }
    // Filtering by a mid-level sub returns its leaf products too.
    const byMid = await getProducts({ subCategory: "sub-headphone", limit: 50 });
    expect(byMid.products.length).toBeGreaterThanOrEqual(2);
    expect(byMid.products.every((p) => p.midCategoryId === "sub-headphone")).toBe(true);
  });

  it("fetches one product and rejects unknown ids with 404", async () => {
    const product = await getProduct("p-nova-x14-pro");
    expect(product.name).toContain("نوا");
    expect(product.sellers).toHaveLength(3);
    await expect(getProduct("nope")).rejects.toMatchObject({ status: 404 });
  });
});
