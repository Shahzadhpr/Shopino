import { discountedPrice } from "./format";
import { normalizeDigits } from "./digits";

// Pure listing-filter logic: URL parsing/serialization, filtering and facets.
// The listing page stays presentational; every rule here is unit-testable.

// Sort options shown as pills on the listing page (value = URL param).
export const SORT_OPTIONS = [
  { value: "newest", label: "جدیدترین" },
  { value: "bestselling", label: "پرفروش‌ترین" },
  { value: "discount", label: "بیشترین تخفیف" },
  { value: "rating", label: "بالاترین امتیاز" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
];

// Minimum-rating choices offered in the filter panel (0 = any rating).
export const RATING_OPTIONS = [
  { value: 0, label: "همه امتیازها" },
  { value: 4, label: "۴ ستاره به بالا" },
  { value: 4.5, label: "۴٫۵ ستاره به بالا" },
];

const SORT_VALUES = new Set(SORT_OPTIONS.map((option) => option.value));
const RATING_VALUES = new Set(RATING_OPTIONS.map((option) => option.value));
const MAX_QUERY_LENGTH = 80;
const MAX_BRANDS = 12;

// The price a shopper actually pays (cheapest offer after discount).
export const finalPrice = (product) => discountedPrice(product?.price, product?.discount);

// Empty filter state; null prices mean "use the catalog bounds".
export const emptyFilters = () => ({
  q: "",
  category: "",
  brands: [],
  minPrice: null,
  maxPrice: null,
  availableOnly: false,
  discountOnly: false,
  minRating: 0,
  sort: "newest",
});

// Parse a non-negative integer param, tolerating Persian digits; else null.
const parsePrice = (value) => {
  if (value == null || value === "") return null;
  // Digits (any script) with optional thousand separators; nothing else.
  if (!/^[\d۰-۹٠-٩,٬\s]+$/.test(String(value))) return null;
  const digits = normalizeDigits(value).replace(/[^\d]/g, "");
  if (!digits) return null;
  const amount = Number(digits);
  return Number.isSafeInteger(amount) && amount >= 0 ? amount : null;
};

// Read filters from URLSearchParams, whitelisting every value (plain text only).
export const parseFilters = (params) => {
  const filters = emptyFilters();
  const get = (key) => params?.get?.(key) ?? null;

  // Search text is capped and stripped of markup-significant characters.
  filters.q = String(get("q") ?? "")
    .replace(/[<>"'`]/g, "")
    .trim()
    .slice(0, MAX_QUERY_LENGTH);
  // Category ids are slug-shaped; anything else is ignored, never trusted.
  const category = String(get("category") ?? get("subCategory") ?? "");
  filters.category = /^[\w-]{1,64}$/.test(category) ? category : "";
  // Brands repeat as ?brand=a&brand=b (comma lists from old links also work).
  const rawBrands = params?.getAll ? params.getAll("brand") : [];
  filters.brands = [
    ...new Set(
      rawBrands
        .flatMap((value) => String(value).split(","))
        .map((value) => value.replace(/[<>"'`]/g, "").trim().slice(0, 40))
        .filter(Boolean),
    ),
  ].slice(0, MAX_BRANDS);

  filters.minPrice = parsePrice(get("minPrice"));
  filters.maxPrice = parsePrice(get("maxPrice"));
  if (
    filters.minPrice != null &&
    filters.maxPrice != null &&
    filters.minPrice > filters.maxPrice
  ) {
    [filters.minPrice, filters.maxPrice] = [filters.maxPrice, filters.minPrice];
  }
  filters.availableOnly = get("available") === "1";
  filters.discountOnly = get("discount") === "1";
  const rating = Number(get("rating"));
  filters.minRating = RATING_VALUES.has(rating) ? rating : 0;
  const sort = String(get("sort") ?? "");
  filters.sort = SORT_VALUES.has(sort) ? sort : "newest";
  return filters;
};

// Serialize filters back to URLSearchParams, omitting every default value.
export const filtersToParams = (filters) => {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  for (const brand of filters.brands ?? []) params.append("brand", brand);
  if (filters.minPrice != null) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice != null) params.set("maxPrice", String(filters.maxPrice));
  if (filters.availableOnly) params.set("available", "1");
  if (filters.discountOnly) params.set("discount", "1");
  if (filters.minRating > 0) params.set("rating", String(filters.minRating));
  if (filters.sort && filters.sort !== "newest") params.set("sort", filters.sort);
  return params;
};

// How many filters are active (drives the mobile badge and clear button).
export const countActiveFilters = (filters) =>
  (filters.q ? 1 : 0) +
  (filters.category ? 1 : 0) +
  (filters.brands?.length ?? 0) +
  (filters.minPrice != null || filters.maxPrice != null ? 1 : 0) +
  (filters.availableOnly ? 1 : 0) +
  (filters.discountOnly ? 1 : 0) +
  (filters.minRating > 0 ? 1 : 0);

// Normalize Persian/Arabic text so search matches typed variants (ی/ي, ک/ك).
const normalizeText = (value) =>
  String(value ?? "")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/‌/g, " ")
    .trim()
    .toLowerCase();

// Does a product belong to a category id at any tree level (root/sub/leaf)?
const inCategory = (product, categoryId) =>
  product.categoryPathIds?.includes(categoryId) ||
  product.categoryId === categoryId ||
  product.subCategoryId === categoryId ||
  product.midCategoryId === categoryId;

// Sort comparators keyed by the `sort` filter value.
const SORTERS = {
  newest: (a, b) => String(b.createdAt).localeCompare(String(a.createdAt)),
  bestselling: (a, b) => b.salesCount - a.salesCount,
  discount: (a, b) => b.discount - a.discount || finalPrice(a) - finalPrice(b),
  rating: (a, b) => b.rating - a.rating || b.commentCount - a.commentCount,
  "price-asc": (a, b) => finalPrice(a) - finalPrice(b),
  "price-desc": (a, b) => finalPrice(b) - finalPrice(a),
};

// Apply every active filter, then sort; returns a new array, input untouched.
export const filterProducts = (products = [], filters = emptyFilters()) => {
  const term = normalizeText(filters.q);
  const brands = new Set(filters.brands ?? []);
  const list = products.filter((product) => {
    if (filters.category && !inCategory(product, filters.category)) return false;
    if (brands.size && !brands.has(product.brand)) return false;
    const price = finalPrice(product);
    if (filters.minPrice != null && price < filters.minPrice) return false;
    if (filters.maxPrice != null && price > filters.maxPrice) return false;
    if (filters.availableOnly && product.stock <= 0) return false;
    if (filters.discountOnly && product.discount <= 0) return false;
    if (filters.minRating > 0 && product.rating < filters.minRating) return false;
    if (term) {
      const haystack = normalizeText(
        `${product.name} ${product.brand} ${product.categoryTitle ?? ""} ${product.midCategoryTitle ?? ""} ${product.subCategoryTitle ?? ""} ${(product.tags ?? []).join(" ")}`,
      );
      if (!haystack.includes(term)) return false;
    }
    return true;
  });
  return list.sort(SORTERS[filters.sort] ?? SORTERS.newest);
};

// Catalog price bounds (final prices) for the range control, rounded outward.
export const priceBounds = (products = []) => {
  const prices = products.map(finalPrice).filter((price) => price > 0);
  if (!prices.length) return { min: 0, max: 0 };
  return {
    min: Math.floor(Math.min(...prices) / 100000) * 100000,
    max: Math.ceil(Math.max(...prices) / 100000) * 100000,
  };
};

// Brand facet list with counts, from the category/search-scoped base set.
export const brandFacets = (products = []) => {
  const counts = new Map();
  for (const product of products) {
    if (product.brand) counts.set(product.brand, (counts.get(product.brand) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "fa"));
};

// Find a category node by id at any tree level (root, sub or leaf).
export const findCategory = (categories = [], id) => {
  for (const category of categories) {
    if (category.id === id) return category;
    const found = findCategory(category.subCategories ?? [], id);
    if (found) return found;
  }
  return null;
};

// Product count for a category id at any tree level.
export const categoryCount = (products = [], categoryId) =>
  products.filter((product) => inCategory(product, categoryId)).length;
