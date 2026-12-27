import { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS, SAMPLE_SELLERS } from "@/data/sampleCatalog";
import { resolveImageUrl } from "@/lib/images";

// Catalog service: async interface over the local sample catalog (demo data).
// A real backend can replace the sample source later without touching the UI,
// because every function keeps the same signature and normalized shapes.

// Small simulated latency so loading skeletons behave like a real fetch.
const delay = () =>
  new Promise((resolve) => setTimeout(resolve, import.meta.env.MODE === "test" ? 0 : 140));

// Normalize one seller entry from either list or detail payload shapes.
const normalizeSeller = (entry) => {
  const seller = entry?.seller;
  const sellerId = typeof seller === "string" ? seller : seller?._id ?? seller?.id ?? null;
  // Seller contact details from the payload are deliberately not carried over.
  return {
    offerId: entry?._id ?? entry?.id ?? null,
    sellerId,
    sellerName: typeof seller === "object" ? seller?.name ?? "فروشنده شاپینو" : "فروشنده شاپینو",
    sellerCity: typeof seller === "object" ? seller?.city ?? null : null,
    sellerRating: typeof seller === "object" ? Number(seller?.rating) || 0 : 0,
    sellerSalesCount: typeof seller === "object" ? Number(seller?.salesCount) || 0 : 0,
    isOfficial: typeof seller === "object" ? Boolean(seller?.isOfficial) : false,
    price: Number(entry?.price) || 0,
    stock: Number(entry?.stock) || 0,
  };
};

// Normalize a raw product into the shape every UI component consumes.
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
    brand: raw.brand ?? "",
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
    salesCount: Number(raw.salesCount) || 0,
    amazing: Boolean(raw.amazing),
    colors: Array.isArray(raw.colors) ? raw.colors : [],
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    categoryId: raw.categoryId ?? null,
    categoryTitle: raw.categoryTitle ?? null,
    subCategoryId: typeof sub === "string" ? sub : sub?._id ?? sub?.id ?? raw.subCategoryId ?? null,
    subCategoryTitle: typeof sub === "object" ? sub?.title ?? null : raw.subCategoryTitle ?? null,
    midCategoryId: raw.midCategoryId ?? null,
    midCategoryTitle: raw.midCategoryTitle ?? null,
    categoryPathIds: Array.isArray(raw.categoryPathIds) ? raw.categoryPathIds : [],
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
    tagline: raw.tagline ?? "",
    iconKey: raw.iconKey ?? null,
    gradient: Array.isArray(raw.gradient) ? raw.gradient : null,
    icon: raw.icon ? resolveImageUrl(raw.icon) : null,
    image: raw.image ?? (raw.iconKey && raw.slug ? `${import.meta.env.BASE_URL}assets/categories/${raw.slug}.svg` : null),
    parent: typeof raw.parent === "string" ? raw.parent : raw.parent?._id ?? null,
    filters: Array.isArray(raw.filters) ? raw.filters : [],
    subCategories: Array.isArray(children) ? children.map(normalizeCategory).filter(Boolean) : [],
    createdAt: raw.createdAt ?? null,
  };
};

// Look up sample seller details for an offer, defaulting to the store itself.
const sellerById = (sellerId) =>
  SAMPLE_SELLERS.find((seller) => seller.id === sellerId) ?? SAMPLE_SELLERS[0];

// Full category path (root -> sub -> leaf) titles and ids for a sample product.
const categoryTitles = (product) => {
  const category = SAMPLE_CATEGORIES.find((entry) => entry.id === product.categoryId);
  const mid = category?.subCategories.find((entry) =>
    entry.subCategories?.some((leaf) => leaf.id === product.subCategoryId),
  );
  const leaf = mid?.subCategories.find((entry) => entry.id === product.subCategoryId);
  return {
    categoryTitle: category?.title ?? null,
    midCategoryId: mid?.id ?? null,
    midCategoryTitle: mid?.title ?? null,
    subCategoryTitle: leaf?.title ?? null,
    categoryPathIds: [category?.id, mid?.id, leaf?.id].filter(Boolean),
  };
};

// Shape one sample product like a raw payload, then normalize it.
const toProduct = (sample) =>
  normalizeProduct({
    ...sample,
    ...categoryTitles(sample),
    images: [`${import.meta.env.BASE_URL}assets/products/${sample.id}.svg`],
    sellers: sample.sellers.map((offer) => ({
      _id: `${sample.id}-${offer.sellerId}`,
      seller: sellerById(offer.sellerId),
      price: offer.price,
      stock: offer.stock,
    })),
  });

// All sample products, normalized once per call so callers cannot mutate data.
const allProducts = () => SAMPLE_PRODUCTS.map(toProduct);

// Fetch the full category tree for the mega menu and home category sections.
export const getCategories = async () => {
  await delay();
  return SAMPLE_CATEGORIES.map(normalizeCategory).filter(Boolean);
};

// Fetch flat leaf categories (the level products attach to), with parents.
export const getSubCategories = async () => {
  await delay();
  return SAMPLE_CATEGORIES.flatMap((category) =>
    (category.subCategories ?? []).flatMap((sub) =>
      (sub.subCategories ?? []).map((leaf) =>
        normalizeCategory({ ...leaf, parent: sub.id }),
      ),
    ),
  ).filter(Boolean);
};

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
  product.categoryPathIds.includes(categoryId) ||
  product.categoryId === categoryId ||
  product.subCategoryId === categoryId;

// Sort comparators keyed by the `sort` query param.
const SORTERS = {
  newest: (a, b) => String(b.createdAt).localeCompare(String(a.createdAt)),
  discount: (a, b) => b.discount - a.discount,
  bestselling: (a, b) => b.salesCount - a.salesCount,
  rating: (a, b) => b.rating - a.rating || b.commentCount - a.commentCount,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

// Fetch a page of products; params: category/subCategory, q, sort, page, limit.
export const getProducts = async (params = {}) => {
  await delay();
  const { category, subCategory, q, sort, amazing } = params;
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.max(1, Number(params.limit) || 20);
  let list = allProducts();

  const categoryId = category ?? subCategory;
  if (categoryId) list = list.filter((product) => inCategory(product, categoryId));
  if (amazing) list = list.filter((product) => product.amazing);
  if (q) {
    const term = normalizeText(q);
    list = list.filter((product) =>
      normalizeText(
        `${product.name} ${product.brand} ${product.categoryTitle ?? ""} ${product.midCategoryTitle ?? ""} ${product.subCategoryTitle ?? ""} ${product.tags.join(" ")}`,
      ).includes(term),
    );
  }
  list = [...list].sort(SORTERS[sort] ?? SORTERS.newest);

  const totalProducts = list.length;
  const totalPages = Math.max(1, Math.ceil(totalProducts / limit));
  const start = (page - 1) * limit;
  return {
    products: list.slice(start, start + limit),
    pagination: { page, limit, totalProducts, totalPages },
  };
};

// Fetch one product by id; unknown ids reject with a 404-shaped error.
export const getProduct = async (id) => {
  await delay();
  const sample = SAMPLE_PRODUCTS.find((product) => product.id === id);
  if (!sample) {
    const error = new Error("محصول یافت نشد");
    error.status = 404;
    throw error;
  }
  return toProduct(sample);
};

// Fresh cart snapshot for one offer, or null when it no longer exists.
export const resolveCartSnapshot = (productId, sellerId) => {
  const sample = SAMPLE_PRODUCTS.find((product) => product.id === productId);
  const offer = sample?.sellers.find((entry) => entry.sellerId === sellerId);
  if (!sample || !offer) return null;
  return {
    name: sample.name,
    image: `${import.meta.env.BASE_URL}assets/products/${sample.id}.svg`,
    price: offer.price,
    discount: sample.discount,
    stock: offer.stock,
    sellerName: sellerById(sellerId).name,
  };
};
