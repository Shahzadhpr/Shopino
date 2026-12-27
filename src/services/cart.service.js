import http from "./http";
import { normalizeProduct } from "./catalog.service";
import { discountedPrice } from "@/lib/format";
import { resolveImageUrl } from "@/lib/images";

// Unwrap the API envelope ({ data: ... }) tolerantly.
const unwrap = (data) => data?.data ?? data ?? {};

// VAT rate shown on the invoice (matches the storefront's 9% label).
export const TAX_RATE = 0.09;

// Clamp a quantity to [1, stock]; unknown stock means no upper cap.
export const clampQuantity = (quantity, stock) => {
  const wanted = Math.max(1, Math.floor(Number(quantity) || 1));
  const cap = Number(stock) || 0;
  return cap > 0 ? Math.min(wanted, cap) : wanted;
};

// Normalize one cart item from guest storage or any server payload shape.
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

// Normalize a whole cart payload (several envelope shapes are tolerated).
export const normalizeCart = (payload) => {
  const data = unwrap(payload);
  const list =
    data.cart?.items ?? data.items ?? (Array.isArray(data.cart) ? data.cart : null) ?? [];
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

// Invoice math: gross, discount, 9% VAT on the net amount, payable total.
export const calculateInvoice = (items = []) => {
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
  return { count, gross, discountAmount, net, tax, total: net + tax };
};

// Fetch the logged-in user's server cart.
export const getServerCart = async () => {
  const { data } = await http.get("/v1/cart");
  return normalizeCart(data);
};

// Add one item to the server cart; returns the cart when the API sends it.
export const addToServerCart = async ({ productId, sellerId, quantity }) => {
  const { data } = await http.post("/v1/cart/add", { productId, sellerId, quantity });
  const items = normalizeCart(data);
  return items.length ? items : null;
};

// Set an exact quantity on the server (quantity <= 0 removes the item).
export const updateServerCartItem = async ({ productId, sellerId, quantity }) => {
  const { data } = await http.patch("/v1/cart/update", { productId, sellerId, quantity });
  const items = normalizeCart(data);
  return items.length ? items : null;
};

// Remove one item from the server cart.
export const removeServerCartItem = async ({ productId, sellerId }) => {
  const { data } = await http.post("/v1/cart/remove", { productId, sellerId });
  const items = normalizeCart(data);
  return items.length ? items : null;
};

// Merge guest items into the server cart, reporting per-item failures.
export const mergeGuestCart = async (guestItems = []) => {
  const failed = [];
  for (const item of guestItems) {
    try {
      await addToServerCart({
        productId: item.productId,
        sellerId: item.sellerId,
        quantity: clampQuantity(item.quantity, item.snapshot?.stock),
      });
    } catch {
      failed.push(item);
    }
  }
  return { merged: guestItems.length - failed.length, failed };
};

// Fetch checkout cities from the location API.
export const getCities = async () => {
  const { data } = await http.get("/v1/location/");
  const cities = unwrap(data).cities ?? [];
  return Array.isArray(cities)
    ? cities
        .filter((city) => city && city.id !== undefined && city.name)
        .map((city) => ({ id: Number(city.id), name: String(city.name) }))
    : [];
};

// Only https payment URLs from the API may be followed (no open redirect).
export const safePaymentUrl = (value) => {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
};

// Create a checkout from the server cart with the shipping address.
export const createCheckout = async ({ address, postalCode, cityId, coordinates }) => {
  const shippingAddress = { address, postalCode, cityId: Number(cityId) };
  if (coordinates?.lat && coordinates?.lng) {
    shippingAddress.coordinates = { lat: coordinates.lat, lng: coordinates.lng };
  }
  const { data } = await http.post("/v1/checkout/", { shippingAddress });
  const payload = unwrap(data);
  const paymentUrl = safePaymentUrl(
    payload.paymentUrl ?? payload.url ?? payload.redirectUrl ?? payload.payment?.url,
  );
  return { order: payload.order ?? payload, paymentUrl };
};
