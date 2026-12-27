// Pure helpers for the demo panels: stats, filtering and form validation.
// No network and no storage here; panels keep mutations in local state.
import { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS } from "@/data/sampleCatalog";
import { normalizeDigits } from "./digits";

// Whitelisted demo roles for the clearly-labeled role switcher.
export const DEMO_ROLES = [
  { id: "buyer", label: "خریدار", path: "/account" },
  { id: "seller", label: "فروشنده", path: "/seller" },
  { id: "admin", label: "ادمین", path: "/admin" },
];

// Anything outside the whitelist falls back to the buyer demo.
export const normalizeDemoRole = (value) =>
  DEMO_ROLES.some((role) => role.id === value) ? value : "buyer";

// Order status labels and pill tones shared by all three panels.
export const ORDER_STATUS = {
  pending: { label: "در انتظار پرداخت", tone: "amber" },
  processing: { label: "در حال پردازش", tone: "sky" },
  shipping: { label: "در حال ارسال", tone: "violet" },
  delivered: { label: "تحویل‌شده", tone: "teal" },
  cancelled: { label: "لغوشده", tone: "rose" },
  returned: { label: "مرجوع‌شده", tone: "slate" },
};

// Seller application/shop status labels and tones.
export const SELLER_STATUS = {
  approved: { label: "فعال", tone: "teal" },
  pending: { label: "در انتظار تایید", tone: "amber" },
  suspended: { label: "تعلیق‌شده", tone: "rose" },
  rejected: { label: "ردشده", tone: "slate" },
};

// Next fulfilment step for the admin/seller "advance order" action.
export const nextOrderStatus = (status) =>
  ({ pending: "processing", processing: "shipping", shipping: "delivered" })[status] ?? null;

// Look up a catalog product by id (undefined when unknown).
export const productById = (id) => SAMPLE_PRODUCTS.find((product) => product.id === id);

// Category title for a root category id, with a safe fallback.
export const categoryTitle = (id) =>
  SAMPLE_CATEGORIES.find((category) => category.id === id)?.title ?? "—";

// Headline marketplace numbers derived from the sample collections.
export const computeAdminStats = ({ products, orders, users, sellers, months }) => ({
  sales: months.reduce((sum, month) => sum + month.sales, 0),
  orders: months.reduce((sum, month) => sum + month.orders, 0),
  users: users.length,
  products: products.length,
  sellers: sellers.filter((seller) => seller.status === "approved").length,
  pendingSellers: sellers.filter((seller) => seller.status === "pending").length,
  openOrders: orders.filter((order) => ["pending", "processing", "shipping"].includes(order.status)).length,
  lowStock: products.filter(
    (product) => product.sellers.reduce((sum, offer) => sum + offer.stock, 0) <= 5,
  ).length,
});

// One seller's product rows: catalog product joined with their own offer.
export const sellerProductRows = (sellerId, products = SAMPLE_PRODUCTS) =>
  products.flatMap((product) => {
    const offer = product.sellers.find((entry) => entry.sellerId === sellerId);
    return offer ? [{ ...product, offer }] : [];
  });

// Orders containing at least one item from the given seller.
export const sellerOrders = (sellerId, orders) =>
  orders.filter((order) => order.items.some((item) => item.sellerId === sellerId));

// Orders belonging to one buyer, newest first.
export const buyerOrders = (userId, orders) =>
  orders
    .filter((order) => order.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

// Case-insensitive plain-text search across the given row fields.
export const filterRows = (rows, query, fields) => {
  const term = String(query ?? "").trim().toLowerCase();
  if (!term) return rows;
  return rows.filter((row) =>
    fields.some((field) => String(row[field] ?? "").toLowerCase().includes(term)),
  );
};

// Strip markup characters; panel forms only ever store plain text.
export const sanitizePlainText = (value, maxLength = 120) =>
  String(value ?? "")
    .replace(/[<>"'`\\]/g, "")
    .trim()
    .slice(0, maxLength);

// Validate the seller onboarding form; returns Persian field errors.
export const validateSellerRegistration = (values) => {
  const errors = {};
  if (sanitizePlainText(values.shopName).length < 3) errors.shopName = "نام فروشگاه را کامل وارد کنید";
  if (sanitizePlainText(values.owner).length < 3) errors.owner = "نام صاحب فروشگاه را وارد کنید";
  if (!/^09\d{9}$/.test(normalizeDigits(values.phone ?? ""))) errors.phone = "شماره موبایل معتبر نیست";
  if (!sanitizePlainText(values.city)) errors.city = "شهر را انتخاب کنید";
  if (!sanitizePlainText(values.category)) errors.category = "دسته‌ی اصلی فروش را انتخاب کنید";
  if (!["شخص حقیقی", "شخص حقوقی"].includes(values.sellerType)) errors.sellerType = "نوع فروشنده را انتخاب کنید";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.email ?? "").trim())) errors.email = "ایمیل معتبر وارد کنید";
  if (sanitizePlainText(values.address, 200).length < 10) errors.address = "نشانی کامل فروشگاه را وارد کنید";
  if (sanitizePlainText(values.description, 600).length < 20) errors.description = "درباره‌ی فروشگاه حداقل چند جمله بنویسید";
  const docs = values.documents ?? {};
  if (!docs.nationalCard) errors.nationalCard = "تصویر کارت ملی / شناسه‌ی ملی لازم است";
  if (!docs.businessLicense) errors.businessLicense = "تصویر جواز کسب لازم است";
  if (!values.accepted) errors.accepted = "پذیرش قوانین فروشندگان لازم است";
  return errors;
};

// Validate a seller product add/edit form (price/stock are Toman/counts).
export const validateSellerProduct = (values) => {
  const errors = {};
  if (sanitizePlainText(values.name).length < 4) errors.name = "نام کالا را کامل وارد کنید";
  const price = Number(normalizeDigits(values.price ?? ""));
  if (!Number.isFinite(price) || price < 1000) errors.price = "قیمت معتبر به تومان وارد کنید";
  const stock = Number(normalizeDigits(values.stock ?? ""));
  if (!Number.isInteger(stock) || stock < 0) errors.stock = "موجودی باید عدد صحیح باشد";
  if (!sanitizePlainText(values.categoryId)) errors.categoryId = "دسته‌بندی را انتخاب کنید";
  return errors;
};

// Validate a buyer address form (10-digit postal code, Persian digits ok).
export const validateAddress = (values) => {
  const errors = {};
  if (sanitizePlainText(values.title).length < 2) errors.title = "عنوان آدرس را وارد کنید";
  if (!sanitizePlainText(values.city)) errors.city = "شهر را وارد کنید";
  if (sanitizePlainText(values.address, 200).length < 10) errors.address = "نشانی کامل را وارد کنید";
  if (!/^\d{10}$/.test(normalizeDigits(values.postalCode ?? ""))) errors.postalCode = "کد پستی ۱۰ رقمی است";
  return errors;
};
