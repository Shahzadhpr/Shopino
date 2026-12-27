import { SAMPLE_CITIES, SAMPLE_DELIVERY_METHODS, SAMPLE_PAYMENT_METHODS } from "@/data/sampleCommunity";
import { validateFields } from "@/Validators";
import CheckoutSchema from "@/Validators/checkout";
import { calculateInvoice } from "./cart.service";

// Sample order service: validates checkout, prices it from the cart items
// (never from user input) and persists the order locally for the demo.

export const LOCAL_ORDERS_KEY = "shopino-sample-orders-v1";
const MAX_LOCAL_ORDERS = 20;

// Small simulated latency so the submit loading state is visible.
const delay = () =>
  new Promise((resolve) => setTimeout(resolve, import.meta.env.MODE === "test" ? 0 : 650));

// Read locally placed sample orders; corrupt storage degrades to empty.
export const readLocalOrders = (storage = globalThis.localStorage) => {
  try {
    const parsed = JSON.parse(storage?.getItem(LOCAL_ORDERS_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((order) => order?.id) : [];
  } catch {
    return [];
  }
};

// Place a sample order from validated form values plus current cart items.
export const createSampleOrder = async (formValues, items = []) => {
  if (!items.length) throw new Error("سبد خرید خالی است");
  const { success, data, errors } = validateFields(CheckoutSchema, formValues);
  if (!success) {
    const error = new Error("اطلاعات فرم کامل نیست");
    error.fieldErrors = errors;
    throw error;
  }
  await delay();
  const invoice = calculateInvoice(items, { deliveryMethod: data.deliveryMethod });
  const city = SAMPLE_CITIES.find((entry) => entry.id === data.cityId);
  const delivery = SAMPLE_DELIVERY_METHODS.find((entry) => entry.id === data.deliveryMethod);
  const payment = SAMPLE_PAYMENT_METHODS.find((entry) => entry.id === data.paymentMethod);
  const order = {
    id: `SH-${String(Date.now()).slice(-6)}`,
    status: "processing",
    isSample: true,
    createdAt: new Date().toISOString(),
    customer: { fullName: data.fullName, phone: data.phone },
    shippingAddress: {
      cityId: data.cityId,
      city: city?.name ?? "",
      address: data.address,
      postalCode: data.postalCode,
      note: data.note ?? "",
      coordinates: data.coordinates ?? null,
    },
    deliveryMethod: delivery?.id,
    deliveryTitle: delivery?.title,
    etaDays: delivery?.etaDays,
    paymentMethod: payment?.id,
    paymentTitle: payment?.title,
    items: items.map((item) => ({
      productId: item.productId,
      sellerId: item.sellerId,
      sellerName: item.sellerName,
      name: item.name,
      image: item.image,
      price: item.price,
      discount: item.discount,
      quantity: item.quantity,
    })),
    invoice,
    total: invoice.total,
  };
  try {
    const orders = [order, ...readLocalOrders()].slice(0, MAX_LOCAL_ORDERS);
    globalThis.localStorage?.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
  } catch {
    // Private mode: the success screen still shows the order summary.
  }
  return order;
};
