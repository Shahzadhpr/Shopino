import http from "./http";

// Unwrap the API envelope ({ data: ... }) tolerantly.
const unwrap = (data) => data?.data ?? data ?? {};

const toNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
};

// Normalize one monthly series point ({ _id: { year, month }, count|revenue }).
const normalizeMonthPoint = (point, valueKey) => ({
  year: toNumber(point?._id?.year),
  month: toNumber(point?._id?.month),
  value: toNumber(point?.[valueKey]),
});

const normalizeSeries = (list, valueKey) =>
  (Array.isArray(list) ? list : [])
    .map((point) => normalizeMonthPoint(point, valueKey))
    .filter((point) => point.year > 0 && point.month >= 1 && point.month <= 12)
    .sort((a, b) => a.year - b.year || a.month - b.month);

// Normalize GET /v1/admin/statistics into the shape the overview renders.
export const normalizeStatistics = (raw) => {
  const stats = raw?.statistics ?? raw ?? {};
  return {
    usersCount: toNumber(stats.usersCount),
    sellersCount: toNumber(stats.sellersCount),
    productsCount: toNumber(stats.productsCount),
    deliveredOrdersCount: toNumber(stats.deliveredOrdersCount),
    ordersPerMonth: normalizeSeries(stats.ordersPerMonth, "count"),
    registrationsPerMonth: normalizeSeries(stats.registrationsPerMonth, "count"),
    revenuePerMonth: normalizeSeries(stats.revenuePerMonth, "revenue"),
    topProducts: (Array.isArray(stats.topProducts) ? stats.topProducts : []).map((item) => ({
      productId: item?.productId ?? item?._id ?? null,
      productName: typeof item?.productName === "string" ? item.productName : "بدون نام",
      totalSold: toNumber(item?.totalSold),
    })),
  };
};

// Fetch admin dashboard statistics (admin token required by the API).
export const getStatistics = async () => {
  const { data } = await http.get("/v1/admin/statistics");
  return normalizeStatistics(unwrap(data));
};

// Delete one product (DELETE /v1/products/{id}, admin token required).
export const deleteProduct = async (id) => {
  const { data } = await http.delete(`/v1/products/${encodeURIComponent(id)}`);
  return unwrap(data);
};

// Create a product from multipart form data (POST /v1/products).
export const createProduct = async (formData) => {
  const { data } = await http.post("/v1/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return unwrap(data);
};

// Update a product from multipart form data (PATCH /v1/products/{id}).
export const updateProduct = async (id, formData) => {
  const { data } = await http.patch(`/v1/products/${encodeURIComponent(id)}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return unwrap(data);
};

// Normalize one seller search hit into a select option.
export const normalizeSellerOption = (raw) => {
  const seller = raw?.seller && typeof raw.seller === "object" ? raw.seller : raw;
  const id = seller?._id ?? seller?.id ?? null;
  if (!id) return null;
  const name = seller?.name || seller?.shopName || "فروشنده شاپینو";
  const phone = seller?.contactDetails?.phone || seller?.phone || "";
  return { value: id, label: phone ? `${name} — ${phone}` : name };
};

// Search sellers by name/phone for the product form (admin only endpoint).
export const searchSellers = async (query) => {
  const { data } = await http.get("/v1/sellers/search", { params: { q: query, limit: 20 } });
  const payload = unwrap(data);
  const list = payload.sellers ?? payload.results ?? (Array.isArray(payload) ? payload : []);
  return (Array.isArray(list) ? list : []).map(normalizeSellerOption).filter(Boolean);
};

// Create a root category (POST /v1/category/, multipart with optional icon).
export const createCategory = async (formData) => {
  const { data } = await http.post("/v1/category/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return unwrap(data);
};

// Edit a root category (PUT /v1/category/{categoryId}, multipart).
export const updateCategory = async (id, formData) => {
  const { data } = await http.put(`/v1/category/${encodeURIComponent(id)}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return unwrap(data);
};

// Delete a root category (DELETE /v1/category/{categoryId}).
export const deleteCategory = async (id) => {
  const { data } = await http.delete(`/v1/category/${encodeURIComponent(id)}`);
  return unwrap(data);
};

// Create a sub/leaf category (POST /v1/category/sub, JSON with parent).
export const createSubCategory = async (payload) => {
  const { data } = await http.post("/v1/category/sub", payload);
  return unwrap(data);
};

// Edit a sub/leaf category (PUT /v1/category/sub/{categoryId}, JSON).
export const updateSubCategory = async (id, payload) => {
  const { data } = await http.put(`/v1/category/sub/${encodeURIComponent(id)}`, payload);
  return unwrap(data);
};

// Delete a sub/leaf category (DELETE /v1/category/sub/{categoryId}).
export const deleteSubCategory = async (id) => {
  const { data } = await http.delete(`/v1/category/sub/${encodeURIComponent(id)}`);
  return unwrap(data);
};
