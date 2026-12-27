import { describe, expect, it } from "vitest";
import {
  brandFacets,
  countActiveFilters,
  emptyFilters,
  filterProducts,
  filtersToParams,
  parseFilters,
  priceBounds,
} from "./productFilters";

// Minimal normalized-product fixture for filter tests.
const product = (overrides = {}) => ({
  id: "p1",
  name: "گوشی نوا",
  brand: "نوا",
  price: 10000000,
  discount: 10,
  rating: 4.6,
  commentCount: 10,
  salesCount: 100,
  stock: 5,
  createdAt: "2026-12-20",
  categoryId: "cat-mobile",
  midCategoryId: "sub-smartphone",
  subCategoryId: "leaf-flagship-phone",
  categoryPathIds: ["cat-mobile", "sub-smartphone", "leaf-flagship-phone"],
  categoryTitle: "موبایل",
  tags: ["پرچم‌دار"],
  ...overrides,
});

const CATALOG = [
  product(),
  product({
    id: "p2", name: "هدفون سونیکا", brand: "سونیکا", price: 8000000, discount: 0,
    rating: 4.9, salesCount: 300, stock: 0, createdAt: "2026-12-24",
    categoryId: "cat-audio", midCategoryId: "sub-headphone",
    subCategoryId: "leaf-anc-headphone",
    categoryPathIds: ["cat-audio", "sub-headphone", "leaf-anc-headphone"],
    categoryTitle: "هدفون و صوتی", tags: [],
  }),
  product({
    id: "p3", name: "لپ‌تاپ هیراد", brand: "هیراد", price: 90000000, discount: 20,
    rating: 4.2, salesCount: 50, stock: 2, createdAt: "2026-12-10",
    categoryId: "cat-laptop", midCategoryId: "sub-gaming-laptop",
    subCategoryId: "leaf-gaming-laptop-pro",
    categoryPathIds: ["cat-laptop", "sub-gaming-laptop", "leaf-gaming-laptop-pro"],
    categoryTitle: "لپ‌تاپ", tags: [],
  }),
];

describe("parseFilters / filtersToParams", () => {
  it("round-trips a full filter set through the URL", () => {
    const filters = {
      ...emptyFilters(),
      q: "گوشی",
      category: "cat-mobile",
      brands: ["نوا", "آریا"],
      minPrice: 1000000,
      maxPrice: 20000000,
      availableOnly: true,
      discountOnly: true,
      minRating: 4.5,
      sort: "price-asc",
    };
    expect(parseFilters(filtersToParams(filters))).toEqual(filters);
    expect(countActiveFilters(filters)).toBe(8);
  });

  it("omits defaults and whitelists hostile or invalid values", () => {
    expect(filtersToParams(emptyFilters()).toString()).toBe("");
    const parsed = parseFilters(
      new URLSearchParams(
        "sort=evil;DROP&rating=9&category=<script>&minPrice=-5&maxPrice=abc&available=yes&q=<b>گوشی</b>",
      ),
    );
    expect(parsed.sort).toBe("newest");
    expect(parsed.minRating).toBe(0);
    expect(parsed.category).toBe("");
    expect(parsed.minPrice).toBeNull();
    expect(parsed.maxPrice).toBeNull();
    expect(parsed.availableOnly).toBe(false);
    expect(parsed.q).not.toContain("<");
  });

  it("accepts Persian-digit prices and swaps an inverted range", () => {
    const parsed = parseFilters(new URLSearchParams("minPrice=۵۰۰۰۰۰۰&maxPrice=1000000"));
    expect(parsed.minPrice).toBe(1000000);
    expect(parsed.maxPrice).toBe(5000000);
  });
});

describe("filterProducts", () => {
  it("filters by category at root, sub and leaf level", () => {
    for (const category of ["cat-mobile", "sub-smartphone", "leaf-flagship-phone"]) {
      const result = filterProducts(CATALOG, { ...emptyFilters(), category });
      expect(result.map((p) => p.id)).toEqual(["p1"]);
    }
  });

  it("filters by brand, final price range, availability, discount and rating", () => {
    const byBrand = filterProducts(CATALOG, { ...emptyFilters(), brands: ["سونیکا", "هیراد"] });
    expect(byBrand.map((p) => p.id).sort()).toEqual(["p2", "p3"]);
    // Final price of p1 is 9,000,000 after its 10% discount.
    const byPrice = filterProducts(CATALOG, { ...emptyFilters(), minPrice: 8500000, maxPrice: 9500000 });
    expect(byPrice.map((p) => p.id)).toEqual(["p1"]);
    const available = filterProducts(CATALOG, { ...emptyFilters(), availableOnly: true });
    expect(available.map((p) => p.id)).not.toContain("p2");
    const discounted = filterProducts(CATALOG, { ...emptyFilters(), discountOnly: true });
    expect(discounted.map((p) => p.id)).not.toContain("p2");
    const rated = filterProducts(CATALOG, { ...emptyFilters(), minRating: 4.5 });
    expect(rated.map((p) => p.id).sort()).toEqual(["p1", "p2"]);
  });

  it("searches with Persian normalization and sorts every way", () => {
    const found = filterProducts(CATALOG, { ...emptyFilters(), q: "سونیکا" });
    expect(found.map((p) => p.id)).toEqual(["p2"]);
    const ids = (sort) => filterProducts(CATALOG, { ...emptyFilters(), sort }).map((p) => p.id);
    expect(ids("newest")).toEqual(["p2", "p1", "p3"]);
    expect(ids("bestselling")).toEqual(["p2", "p1", "p3"]);
    expect(ids("discount")).toEqual(["p3", "p1", "p2"]);
    expect(ids("rating")).toEqual(["p2", "p1", "p3"]);
    expect(ids("price-asc")).toEqual(["p2", "p1", "p3"]);
    expect(ids("price-desc")).toEqual(["p3", "p1", "p2"]);
    // Input order is never mutated by sorting.
    expect(CATALOG.map((p) => p.id)).toEqual(["p1", "p2", "p3"]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterProducts(CATALOG, { ...emptyFilters(), q: "چیزی-که-نیست" })).toEqual([]);
  });
});

describe("facets", () => {
  it("computes rounded price bounds and brand counts", () => {
    expect(priceBounds(CATALOG)).toEqual({ min: 8000000, max: 72000000 });
    expect(priceBounds([])).toEqual({ min: 0, max: 0 });
    expect(brandFacets(CATALOG)).toHaveLength(3);
    expect(brandFacets(CATALOG)[0].count).toBe(1);
  });
});
