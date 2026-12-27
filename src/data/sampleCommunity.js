// Demo sample community data: fictional users, comments, cities and orders.
// No real people or contact details; ids reuse the sample catalog so the
// product, cart and checkout demo runs fully offline with no backend.
import { SAMPLE_PRODUCTS } from "./sampleCatalog";

// Sample shoppers shown as comment authors (display names only).
export const SAMPLE_USERS = [
  { id: "user-sara", name: "سارا محمدی", city: "تهران", joinedAt: "2024-02-14", ordersCount: 12 },
  { id: "user-amir", name: "امیر رضایی", city: "مشهد", joinedAt: "2024-05-02", ordersCount: 7 },
  { id: "user-niloofar", name: "نیلوفر کریمی", city: "اصفهان", joinedAt: "2023-11-19", ordersCount: 21 },
  { id: "user-reza", name: "رضا احمدی", city: "شیراز", joinedAt: "2024-08-23", ordersCount: 4 },
  { id: "user-maryam", name: "مریم حسینی", city: "کرج", joinedAt: "2024-01-30", ordersCount: 16 },
  { id: "user-kian", name: "کیان مرادی", city: "تبریز", joinedAt: "2024-10-11", ordersCount: 3 },
  { id: "user-zahra", name: "زهرا صادقی", city: "قم", joinedAt: "2023-09-07", ordersCount: 18 },
  { id: "user-ali", name: "علی نجفی", city: "اهواز", joinedAt: "2024-06-16", ordersCount: 9 },
];

// The signed-in shopper of the demo; locally added comments use this name.
export const SAMPLE_CURRENT_USER = { id: "user-demo", name: "کاربر نمونه", city: "تهران" };

// Comment templates rotated across products so every product has reviews.
const COMMENT_TEMPLATES = [
  { rating: 5, title: "کاملاً راضی‌ام", content: "کیفیت ساختش از چیزی که توی عکس دیده می‌شد بهتره و بسته‌بندی هم خیلی تمیز بود. ارسالش دو روزه رسید." },
  { rating: 4, title: "ارزش خرید داره", content: "نسبت به قیمتش عملکرد خوبی داره. فقط کاش رنگ‌بندی بیشتری داشت، ولی در کل از خریدم راضی‌ام." },
  { rating: 5, title: "دقیقاً همون چیزی که می‌خواستم", content: "قبل از خرید چند مدل رو مقایسه کردم و این بهترین انتخاب بود. فروشنده هم سریع جواب سؤال‌هام رو داد." },
  { rating: 4, title: "خوبه، با یه نکته کوچیک", content: "استفاده ازش راحته و کیفیتش قابل قبوله. راهنمای فارسی داخل جعبه نبود ولی راه‌اندازیش سخت نیست." },
  { rating: 5, title: "برای بار دوم خریدم", content: "یکی برای خودم گرفته بودم، این یکی رو برای خانواده سفارش دادم. هر دو بار بدون هیچ مشکلی رسید." },
  { rating: 3, title: "معمولیه", content: "نه خیلی خاصه نه بده؛ کارم رو راه انداخت. با تخفیف خریدمش وگرنه قیمتش یه کم بالاست." },
  { rating: 5, title: "ارسال سریع و اصل", content: "کالا اصل بود و پلمب داشت. قیمت این فروشنده از بقیه کمتر بود و موجودیش هم واقعی بود." },
  { rating: 4, title: "پیشنهاد می‌کنم", content: "بعد از یک ماه استفاده هنوز مثل روز اوله. پشتیبانی شاپینو هم برای پیگیری سفارش خیلی خوب بود." },
];

// Build 4 sample comments per product with rotating authors and dates.
export const SAMPLE_COMMENTS = SAMPLE_PRODUCTS.flatMap((product, productIndex) =>
  Array.from({ length: 4 }, (_, offset) => {
    const pattern = [0, 1, 5, 3];
    const template = COMMENT_TEMPLATES[pattern[(productIndex + offset) % pattern.length]];
    const author = SAMPLE_USERS[(productIndex + offset * 3) % SAMPLE_USERS.length];
    const day = String(2 + ((productIndex * 5 + offset * 7) % 26)).padStart(2, "0");
    return {
      id: `comment-${product.id}-${offset + 1}`,
      productId: product.id,
      authorId: author.id,
      authorName: author.name,
      title: template.title,
      content: template.content,
      rating: template.rating,
      verifiedPurchase: offset !== 2,
      helpfulCount: 3 + ((productIndex + offset * 4) % 28),
      createdAt: `2026-12-${day}T10:30:00.000Z`,
      replies:
        offset === 0
          ? [{ id: `reply-${product.id}`, authorName: "پشتیبانی شاپینو", content: "از اعتماد شما ممنونیم؛ امیدواریم تجربه خوبی داشته باشید.", createdAt: `2026-12-${day}T16:00:00.000Z` }]
          : [],
    };
  }),
);

// Sample delivery cities for the checkout form (no location API needed).
export const SAMPLE_CITIES = [
  { id: "tehran", name: "تهران", province: "تهران", lat: 35.6892, lng: 51.389 },
  { id: "karaj", name: "کرج", province: "البرز", lat: 35.84, lng: 50.9391 },
  { id: "mashhad", name: "مشهد", province: "خراسان رضوی", lat: 36.2605, lng: 59.6168 },
  { id: "isfahan", name: "اصفهان", province: "اصفهان", lat: 32.6546, lng: 51.668 },
  { id: "shiraz", name: "شیراز", province: "فارس", lat: 29.5918, lng: 52.5837 },
  { id: "tabriz", name: "تبریز", province: "آذربایجان شرقی", lat: 38.0962, lng: 46.2738 },
  { id: "qom", name: "قم", province: "قم", lat: 34.6416, lng: 50.8746 },
  { id: "ahvaz", name: "اهواز", province: "خوزستان", lat: 31.3183, lng: 48.6706 },
  { id: "rasht", name: "رشت", province: "گیلان", lat: 37.2808, lng: 49.5832 },
  { id: "kerman", name: "کرمان", province: "کرمان", lat: 30.2907, lng: 57.0679 },
];

// Sample delivery methods; fee null means the free-shipping rule applies.
export const SAMPLE_DELIVERY_METHODS = [
  { id: "standard", title: "ارسال عادی", description: "تحویل ۲ تا ۴ روز کاری؛ سفارش‌های بالای ۵۰۰ هزار تومان رایگان", fee: null, etaDays: "۲ تا ۴ روز کاری" },
  { id: "express", title: "ارسال سریع", description: "تحویل ۱ تا ۲ روز کاری با پیک ویژه", fee: 89000, etaDays: "۱ تا ۲ روز کاری" },
  { id: "pickup", title: "تحویل حضوری", description: "دریافت از فروشگاه مرکزی شاپینو در تهران", fee: 0, etaDays: "آماده تحویل در ۱ روز کاری" },
];

// Sample payment methods; the demo never talks to a real gateway.
export const SAMPLE_PAYMENT_METHODS = [
  { id: "online", title: "پرداخت آنلاین (نمونه)", description: "در نسخه نمایشی پرداختی انجام نمی‌شود" },
  { id: "cod", title: "پرداخت هنگام تحویل", description: "مبلغ سفارش را هنگام دریافت پرداخت کنید" },
];

// Sample past orders, kept for later account/admin sections to reuse.
export const SAMPLE_ORDERS = [
  {
    id: "SH-10482", userId: "user-sara", status: "delivered", createdAt: "2026-12-18T09:15:00.000Z",
    city: "تهران", total: 8690000,
    items: [{ productId: "p-sonica-pro", sellerId: "seller-shopino", quantity: 1, price: 8690000 }],
  },
  {
    id: "SH-10491", userId: "user-amir", status: "shipping", createdAt: "2026-12-24T13:40:00.000Z",
    city: "مشهد", total: 5950000,
    items: [{ productId: "p-vita-watch-s2", sellerId: "seller-shopino", quantity: 1, price: 5950000 }],
  },
  {
    id: "SH-10503", userId: "user-niloofar", status: "processing", createdAt: "2026-12-26T18:05:00.000Z",
    city: "اصفهان", total: 1440000,
    items: [{ productId: "p-niloofar-serum", sellerId: "seller-beautyland", quantity: 2, price: 720000 }],
  },
];
