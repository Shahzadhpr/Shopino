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
