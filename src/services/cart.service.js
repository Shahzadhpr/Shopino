import { normalizeProduct } from "./catalog.service";
import { discountedPrice } from "@/lib/format";
import { resolveImageUrl } from "@/lib/images";

// Cart math and normalization for the fully local demo cart (no backend).
// Items persist in localStorage and are revalidated against the sample
// catalog on load, so stale prices or stock can never be checked out.

// VAT rate shown on the invoice (matches the storefront's 9% label).
export const TAX_RATE = 0.09;
// Standard shipping is free at/above this net amount, flat below it.
export const FREE_SHIPPING_THRESHOLD = 500000;
export const STANDARD_SHIPPING_FEE = 49000;

// Clamp a quantity to [1, stock]; unknown stock means no upper cap.
export const clampQuantity = (quantity, stock) => {
  const wanted = Math.max(1, Math.floor(Number(quantity) || 1));
  const cap = Number(stock) || 0;
  return cap > 0 ? Math.min(wanted, cap) : wanted;
};

// Normalize one cart item from local storage or any payload shape.
export const normalizeCartItem = (raw) => {
  if (!raw || typeof raw !== "object") return null;
  const snapshot = raw.snapshot ?? {};
  const productRaw = raw.product && typeof raw.product === "object" ? raw.product : null;
  const product = productRaw ? normalizeProduct(productRaw) : null;
  const productId =
    raw.productId ?? product?.id ?? (typeof raw.product === "string" ? raw.product : null);
  const sellerRaw = raw.seller;
  const sellerId =
    raw.sellerId ??
    (typeof sellerRaw === "string" ? sellerRaw : sellerRaw?._id ?? sellerRaw?.id ?? null);
  if (!productId || !sellerId) return null;

  // Prefer the matching seller offer for live price/stock when populated.
  const offer = product?.sellers.find((entry) => entry.sellerId === sellerId) ?? null;
  const stock = offer?.stock ?? (Number(snapshot.stock ?? raw.stock) || 0);
  return {
    key: `${productId}:${sellerId}`,
    productId,
    sellerId,
    quantity: clampQuantity(raw.quantity, stock),
    name: product?.name ?? snapshot.name ?? raw.name ?? "محصول",
    image: product?.image ?? resolveImageUrl(snapshot.image ?? raw.image),
    price: offer?.price ?? (Number(raw.price ?? snapshot.price) || 0),
    discount: product?.discount ?? (Number(snapshot.discount) || 0),
    stock: Number(stock) || 0,
    sellerName:
      offer?.sellerName ??
      (typeof sellerRaw === "object" ? sellerRaw?.name : null) ??
      snapshot.sellerName ??
      "فروشنده شاپینو",
  };
};

// Normalize a whole cart list, de-duplicating by product+seller.
export const normalizeCart = (payload) => {
  const data = payload?.data ?? payload ?? {};
  const list =
    data.cart?.items ??
    data.items ??
    (Array.isArray(data.cart) ? data.cart : null) ??
    (Array.isArray(payload) ? payload : []);
  if (!Array.isArray(list)) return [];
  const byKey = new Map();
  for (const item of list.map(normalizeCartItem).filter(Boolean)) {
    const existing = byKey.get(item.key);
    if (existing) {
      existing.quantity = clampQuantity(existing.quantity + item.quantity, item.stock);
    } else {
      byKey.set(item.key, { ...item });
    }
  }
  return [...byKey.values()];
};

// Shipping fee for a delivery method; standard is free over the threshold.
export const shippingFee = (net, deliveryMethod = "standard") => {
  if (deliveryMethod === "pickup") return 0;
  if (deliveryMethod === "express") return 89000;
  return net >= FREE_SHIPPING_THRESHOLD || net <= 0 ? 0 : STANDARD_SHIPPING_FEE;
};

// Invoice math: gross, discount, 9% VAT on net, shipping, payable total.
export const calculateInvoice = (items = [], { deliveryMethod = "standard" } = {}) => {
  let gross = 0;
  let discountAmount = 0;
  let count = 0;
  for (const item of items) {
    const unit = Number(item.price) || 0;
    const qty = Math.max(0, Number(item.quantity) || 0);
    gross += unit * qty;
    discountAmount += (unit - discountedPrice(unit, item.discount)) * qty;
    count += qty;
  }
  const net = gross - discountAmount;
  const tax = Math.round(net * TAX_RATE);
  const shipping = shippingFee(net, deliveryMethod);
  return { count, gross, discountAmount, net, tax, shipping, total: net + tax + shipping };
};

// Only https payment URLs may ever be followed (no open redirect).
export const safePaymentUrl = (value) => {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
};
