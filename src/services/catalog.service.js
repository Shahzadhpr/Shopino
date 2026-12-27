import http from "./http";
import { resolveImageUrl } from "@/lib/images";

// Unwrap the API envelope ({ data: ... }) tolerantly.
const unwrap = (data) => data?.data ?? data ?? {};

// Normalize one seller entry from either list or detail payload shapes.
const normalizeSeller = (entry) => {
  const seller = entry?.seller;
  const sellerId = typeof seller === "string" ? seller : seller?._id ?? seller?.id ?? null;
  // Seller contact details from the payload are deliberately not carried over.
  return {
    offerId: entry?._id ?? entry?.id ?? null,
    sellerId,
    sellerName: typeof seller === "object" ? seller?.name ?? "فروشنده شاپینو" : "فروشنده شاپینو",
    price: Number(entry?.price) || 0,
    stock: Number(entry?.stock) || 0,
  };
};

// Normalize a raw API product into the shape every UI component consumes.
export const normalizeProduct = (raw) => {
  if (!raw || typeof raw !== "object") return null;
  const sellers = Array.isArray(raw.sellers) ? raw.sellers.map(normalizeSeller) : [];
  const prices = sellers.map((s) => s.price).filter((p) => p > 0);
  const images = Array.isArray(raw.images) ? raw.images.filter(Boolean) : [];
  const sub = raw.subCategory;
  return {
    id: raw._id ?? raw.id ?? null,
    name: raw.name ?? "بدون نام",
    slug: raw.slug ?? "",
    description: raw.description ?? "",
    images,
    gallery: images.map((image) => resolveImageUrl(image)),
    image: resolveImageUrl(images[0]),
    sellers,
    price: prices.length ? Math.min(...prices) : 0,
    stock: sellers.reduce((sum, s) => sum + s.stock, 0),
    discount: Number(raw.discount) || 0,
    rating: Number(raw.averageRating ?? raw.rating) || 0,
    commentCount: Number(raw.commentCount) || 0,
    subCategoryId: typeof sub === "string" ? sub : sub?._id ?? sub?.id ?? null,
    subCategoryTitle: typeof sub === "object" ? sub?.title ?? null : null,
    customFields: raw.customFields && typeof raw.customFields === "object" ? raw.customFields : {},
    filterValues: raw.filterValues && typeof raw.filterValues === "object" ? raw.filterValues : {},
    commentSummary:
      typeof raw.commentSummary === "string" && raw.commentSummary.trim()
        ? raw.commentSummary
        : null,
    createdAt: raw.createdAt ?? null,
  };
};

// Normalize a category node recursively (category -> sub -> leaf).
export const normalizeCategory = (raw) => {
  if (!raw || typeof raw !== "object") return null;
  const children = raw.subCategories ?? raw.children ?? [];
  return {
    id: raw._id ?? raw.id ?? null,
    title: raw.title ?? raw.name ?? "بدون عنوان",
    slug: raw.slug ?? "",
    description: raw.description ?? "",
    icon: raw.icon ? resolveImageUrl(raw.icon) : null,
    parent: typeof raw.parent === "string" ? raw.parent : raw.parent?._id ?? null,
    filters: Array.isArray(raw.filters) ? raw.filters : [],
    subCategories: Array.isArray(children) ? children.map(normalizeCategory).filter(Boolean) : [],
    createdAt: raw.createdAt ?? null,
  };
};

// Fetch the full category tree for the mega menu and admin cascade selects.
export const getCategories = async () => {
  const { data } = await http.get("/v1/category/");
  const list = unwrap(data).categories ?? [];
  return Array.isArray(list) ? list.map(normalizeCategory).filter(Boolean) : [];
};

// Fetch flat sub-categories (leaf level used by products).
export const getSubCategories = async () => {
  const { data } = await http.get("/v1/category/sub");
  const list = unwrap(data).categories ?? unwrap(data).subCategories ?? [];
  return Array.isArray(list) ? list.map(normalizeCategory).filter(Boolean) : [];
};

// Fetch a page of products; params map 1:1 to the documented query string.
export const getProducts = async (params = {}) => {
  const { data } = await http.get("/v1/products", { params });
  const payload = unwrap(data);
  const list = payload.products ?? [];
  return {
    products: Array.isArray(list) ? list.map(normalizeProduct).filter(Boolean) : [],
    pagination: payload.pagination ?? null,
  };
};

// Fetch one product by id (the API also tracks the visit server-side).
export const getProduct = async (id) => {
  const { data } = await http.get(`/v1/products/${encodeURIComponent(id)}`);
  return normalizeProduct(unwrap(data).product ?? unwrap(data));
};
