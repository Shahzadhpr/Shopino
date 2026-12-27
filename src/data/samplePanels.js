// Demo sample data for the admin, seller and buyer panels (Shopino v2).
// Everything is fictional: masked phones, invented shops and orders that
// reuse catalog ids, so all three panels render richly with no backend.
import { SAMPLE_PRODUCTS, SAMPLE_SELLERS } from "./sampleCatalog";
import { SAMPLE_USERS } from "./sampleCommunity";

// The demo identities the role switcher presents (sample accounts only).
export const DEMO_BUYER_ID = "user-sara";
export const DEMO_SELLER_ID = "seller-techland";

// Monthly marketplace series for the admin overview charts (Toman).
export const PANEL_MONTHS = [
  { label: "تیر", sales: 1840000000, orders: 312, users: 96 },
  { label: "مرداد", sales: 2130000000, orders: 358, users: 118 },
  { label: "شهریور", sales: 1980000000, orders: 341, users: 104 },
  { label: "مهر", sales: 2560000000, orders: 429, users: 151 },
  { label: "آبان", sales: 2940000000, orders: 487, users: 176 },
  { label: "آذر", sales: 3410000000, orders: 562, users: 214 },
  { label: "دی", sales: 3980000000, orders: 648, users: 263 },
];

// Buyer accounts for the admin users table and the buyer account demo.
export const PANEL_USERS = [
  ...SAMPLE_USERS.map((user, index) => ({
    ...user,
    role: "buyer",
    status: index === 5 ? "banned" : "active",
    phoneMasked: `۰۹۱۲•••${["۴۵۶۷", "۸۹۰۱", "۲۳۴۵", "۶۷۸۹", "۱۰۱۲", "۳۴۵۶", "۷۸۹۰", "۱۲۳۴"][index]}`,
    totalSpent: [48600000, 21300000, 72800000, 9400000, 35100000, 6200000, 56900000, 18400000][index],
    walletBalance: [1250000, 0, 3400000, 180000, 860000, 0, 2100000, 450000][index],
  })),
  { id: "user-parisa", name: "پریسا نادری", city: "رشت", joinedAt: "2025-01-18", ordersCount: 6, role: "buyer", status: "active", phoneMasked: "۰۹۳۵•••۵۶۷۸", totalSpent: 14900000, walletBalance: 320000 },
  { id: "user-omid", name: "امید شریفی", city: "کرمان", joinedAt: "2025-03-04", ordersCount: 2, role: "buyer", status: "active", phoneMasked: "۰۹۱۹•••۹۰۱۲", totalSpent: 4800000, walletBalance: 0 },
  { id: "user-hana", name: "هانا موسوی", city: "تهران", joinedAt: "2024-12-09", ordersCount: 14, role: "buyer", status: "active", phoneMasked: "۰۹۲۱•••۳۴۵۶", totalSpent: 41200000, walletBalance: 980000 },
  { id: "user-admin-demo", name: "مدیر نمونه شاپینو", city: "تهران", joinedAt: "2023-04-01", ordersCount: 0, role: "admin", status: "active", phoneMasked: "۰۹۱۲•••۰۰۰۱", totalSpent: 0, walletBalance: 0 },
];

// Extra seller detail keyed by catalog seller id (owner, money, focus).
const SELLER_DETAIL = {
  "seller-shopino": { owner: "تیم شاپینو", focus: "فروشگاه رسمی", commission: 0, walletBalance: 0, pendingPayout: 0 },
  "seller-techland": { owner: "آرمان تهرانی", focus: "موبایل و لپ‌تاپ", commission: 8, walletBalance: 68400000, pendingPayout: 21300000 },
  "seller-digipars": { owner: "نگار پارسایی", focus: "کالای دیجیتال", commission: 9, walletBalance: 41200000, pendingPayout: 12800000 },
  "seller-mobilecenter": { owner: "سامان اصفهانی", focus: "موبایل و لوازم جانبی", commission: 10, walletBalance: 28700000, pendingPayout: 7400000 },
  "seller-modern-home": { owner: "لیلا شیرازی", focus: "خانه و آشپزخانه", commission: 11, walletBalance: 33500000, pendingPayout: 9600000 },
  "seller-beautyland": { owner: "ترانه کرجی", focus: "زیبایی و سلامت", commission: 12, walletBalance: 19800000, pendingPayout: 5200000 },
  "seller-sportplus": { owner: "پویا تبریزی", focus: "ورزش و سفر", commission: 10, walletBalance: 15400000, pendingPayout: 4100000 },
  "seller-gamestore": { owner: "رادین گیمری", focus: "گیمینگ", commission: 9, walletBalance: 52900000, pendingPayout: 16700000 },
  "seller-laptopyar": { owner: "کیوان یارمحمدی", focus: "لپ‌تاپ و مانیتور", commission: 8, walletBalance: 36100000, pendingPayout: 10900000 },
  "seller-sound": { owner: "صدف قمی", focus: "هدفون و اسپیکر", commission: 11, walletBalance: 12300000, pendingPayout: 3300000 },
};

// Application file the admin reviews before approving a seller: applicant
// details, their own description and each uploaded document with its state.
// All fictional and masked — no real identity or bank data anywhere.
const APPLICATION_DETAIL = {
  "seller-applicant-1": {
    requestId: "REQ-1405-031",
    sellerType: "شخص حقیقی",
    email: "ketabland@example.ir",
    address: "تهران، خیابان انقلاب، کوچه‌ی کتاب، پلاک ۸",
    description: "فروشگاه کتاب و لوازم تحریر با ۶ سال سابقه‌ی فروش حضوری؛ می‌خواهم کتاب‌های کمک‌درسی و رمان را در شاپینو عرضه کنم و ارسال همان‌روز در تهران دارم.",
    documentsList: [
      { title: "کارت ملی صاحب فروشگاه", status: "approved", note: "خوانا و معتبر" },
      { title: "جواز کسب کتاب‌فروشی", status: "pending", note: "در انتظار بررسی کارشناس" },
      { title: "نماد اعتماد الکترونیکی (اینماد)", status: "pending", note: "در انتظار بررسی کارشناس" },
      { title: "شبای بانکی به نام صاحب فروشگاه", status: "approved", note: "با کارت ملی تطابق دارد" },
    ],
  },
  "seller-applicant-2": {
    requestId: "REQ-1405-032",
    sellerType: "شخص حقیقی",
    email: "ava.clothing@example.ir",
    address: "مشهد، بلوار احمدآباد، پاساژ نمونه، واحد ۲۱",
    description: "تولیدکننده‌ی پوشاک زنانه با کارگاه ۱۲ نفره؛ کالکشن فصلی را مستقیم و بدون واسطه در شاپینو می‌فروشم و تعویض سایز ۷ روزه دارم.",
    documentsList: [
      { title: "کارت ملی صاحب فروشگاه", status: "approved", note: "خوانا و معتبر" },
      { title: "جواز کسب تولید پوشاک", status: "approved", note: "اعتبار تا پایان ۱۴۰۶" },
      { title: "نماد اعتماد الکترونیکی (اینماد)", status: "approved", note: "دو ستاره" },
      { title: "شبای بانکی به نام صاحب فروشگاه", status: "approved", note: "با کارت ملی تطابق دارد" },
    ],
  },
  "seller-applicant-3": {
    requestId: "REQ-1405-033",
    sellerType: "شخص حقوقی",
    email: "abzarpars@example.ir",
    address: "اصفهان، شهرک صنعتی نمونه، خیابان سوم، پلاک ۱۴",
    description: "پخش ابزار صنعتی و یراق‌آلات با انبار مرکزی در اصفهان؛ فروش سازمانی و خرده‌فروشی ابزار برقی و دستی با گارانتی رسمی.",
    documentsList: [
      { title: "شناسه‌ی ملی شرکت", status: "approved", note: "ثبت‌شده و فعال" },
      { title: "جواز کسب ابزارفروشی", status: "missing", note: "آپلود نشده — از متقاضی خواسته شود" },
      { title: "نماد اعتماد الکترونیکی (اینماد)", status: "pending", note: "در انتظار بررسی کارشناس" },
      { title: "شبای بانکی شرکت", status: "approved", note: "به نام شرکت است" },
    ],
  },
};

// Default application file for already-approved catalog sellers.
const approvedApplication = (seller) => ({
  requestId: `REQ-${seller.id.replace("seller-", "").toUpperCase()}`,
  sellerType: "شخص حقوقی",
  email: `${seller.id.replace("seller-", "")}@example.ir`,
  address: `${seller.city}، نشانی نمونه‌ی فروشگاه`,
  description: `فروشگاه فعال شاپینو در حوزه‌ی ${SELLER_DETAIL[seller.id]?.focus ?? "کالای عمومی"}؛ پرونده‌ی فروشندگی قبلاً بررسی و تایید شده است.`,
  documentsList: [
    { title: "کارت ملی / شناسه‌ی ملی", status: "approved", note: "تایید شده" },
    { title: "جواز کسب", status: "approved", note: "تایید شده" },
    { title: "نماد اعتماد الکترونیکی (اینماد)", status: "approved", note: "تایید شده" },
    { title: "شبای بانکی", status: "approved", note: "تایید شده" },
  ],
});

// Seller shops: approved catalog sellers plus pending/suspended applicants.
export const PANEL_SELLERS = [
  ...SAMPLE_SELLERS.map((seller) => ({
    ...seller,
    ...SELLER_DETAIL[seller.id],
    ...approvedApplication(seller),
    status: seller.id === "seller-sound" ? "suspended" : "approved",
    phoneMasked: "۰۹۱۲•••۷۷۸۸",
    documents: "کامل",
  })),
  { id: "seller-applicant-1", name: "کتاب‌لند", owner: "مهرنوش کتابی", city: "تهران", rating: 0, salesCount: 0, joinedAt: "2026-12-24", focus: "کتاب و لوازم تحریر", commission: 10, walletBalance: 0, pendingPayout: 0, status: "pending", phoneMasked: "۰۹۳۰•••۱۱۲۲", documents: "در انتظار بررسی", ...APPLICATION_DETAIL["seller-applicant-1"] },
  { id: "seller-applicant-2", name: "پوشاک آوا", owner: "آوا پوشاکی", city: "مشهد", rating: 0, salesCount: 0, joinedAt: "2026-12-25", focus: "پوشاک زنانه", commission: 12, walletBalance: 0, pendingPayout: 0, status: "pending", phoneMasked: "۰۹۱۵•••۳۳۴۴", documents: "کامل", ...APPLICATION_DETAIL["seller-applicant-2"] },
  { id: "seller-applicant-3", name: "ابزار پارس", owner: "حامد ابزاری", city: "اصفهان", rating: 0, salesCount: 0, joinedAt: "2026-12-26", focus: "ابزار و یراق", commission: 9, walletBalance: 0, pendingPayout: 0, status: "pending", phoneMasked: "۰۹۱۳•••۵۵۶۶", documents: "ناقص — مجوز کسب", ...APPLICATION_DETAIL["seller-applicant-3"] },
];

// Price lookup so order totals always match catalog offer prices.
const offerPrice = (productId, sellerId) =>
  SAMPLE_PRODUCTS.find((product) => product.id === productId)?.sellers.find(
    (offer) => offer.sellerId === sellerId,
  )?.price ?? 0;

// Build one sample order with a computed total from its items.
const order = (id, userId, status, createdAt, city, payment, items) => ({
  id,
  userId,
  status,
  createdAt,
  city,
  payment,
  items: items.map(([productId, sellerId, quantity]) => ({
    productId,
    sellerId,
    quantity,
    price: offerPrice(productId, sellerId),
  })),
  total: items.reduce(
    (sum, [productId, sellerId, quantity]) => sum + offerPrice(productId, sellerId) * quantity,
    0,
  ),
});

// Marketplace orders across buyers, sellers and every fulfilment status.
export const PANEL_ORDERS = [
  order("SH-10521", "user-sara", "shipping", "2026-12-26T10:20:00.000Z", "تهران", "online", [["p-sonica-pro", "seller-techland", 1], ["p-nova-charger-67w", "seller-techland", 2]]),
  order("SH-10518", "user-sara", "delivered", "2026-12-18T09:15:00.000Z", "تهران", "online", [["p-vita-watch-s2", "seller-techland", 1]]),
  order("SH-10512", "user-sara", "processing", "2026-12-27T08:40:00.000Z", "تهران", "cod", [["p-niloofar-serum", "seller-beautyland", 2], ["p-ava-hair-mask-set", "seller-beautyland", 1]]),
  order("SH-10509", "user-amir", "delivered", "2026-12-15T14:05:00.000Z", "مشهد", "online", [["p-nova-play-console", "seller-gamestore", 1], ["p-hirad-controller", "seller-gamestore", 1]]),
  order("SH-10507", "user-niloofar", "shipping", "2026-12-25T11:30:00.000Z", "اصفهان", "online", [["p-parstech-aero-14", "seller-techland", 1]]),
  order("SH-10504", "user-reza", "pending", "2026-12-27T07:12:00.000Z", "شیراز", "cod", [["p-lotus-airfryer-55", "seller-modern-home", 1]]),
  order("SH-10501", "user-maryam", "delivered", "2026-12-12T16:45:00.000Z", "کرج", "online", [["p-aria-a55", "seller-digipars", 1], ["p-nova-powerbank-20k", "seller-mobilecenter", 1]]),
  order("SH-10498", "user-kian", "cancelled", "2026-12-10T09:00:00.000Z", "تبریز", "online", [["p-radin-dumbbell", "seller-sportplus", 1]]),
  order("SH-10495", "user-zahra", "delivered", "2026-12-08T13:25:00.000Z", "قم", "online", [["p-sonica-boom", "seller-sound", 1], ["p-ava-buds", "seller-shopino", 2]]),
  order("SH-10492", "user-ali", "processing", "2026-12-26T19:50:00.000Z", "اهواز", "online", [["p-caspian-monitor-27", "seller-techland", 1], ["p-caspian-keyboard-mouse", "seller-techland", 1]]),
  order("SH-10489", "user-parisa", "returned", "2026-12-05T10:10:00.000Z", "رشت", "online", [["p-vita-runner", "seller-sportplus", 1]]),
  order("SH-10486", "user-hana", "delivered", "2026-12-03T15:35:00.000Z", "تهران", "online", [["p-nova-x14-pro", "seller-techland", 1]]),
  order("SH-10483", "user-omid", "pending", "2026-12-27T06:05:00.000Z", "کرمان", "cod", [["p-vita-fit-band", "seller-digipars", 2]]),
  order("SH-10480", "user-sara", "delivered", "2026-11-28T12:00:00.000Z", "تهران", "online", [["p-lotus-kettle", "seller-modern-home", 1], ["p-niloofar-sunscreen", "seller-beautyland", 3]]),
  order("SH-10477", "user-amir", "shipping", "2026-12-24T17:20:00.000Z", "مشهد", "online", [["p-hirad-headset-pro", "seller-gamestore", 1]]),
  order("SH-10474", "user-niloofar", "delivered", "2026-11-25T09:45:00.000Z", "اصفهان", "online", [["p-mehr-robot-vacuum", "seller-modern-home", 1]]),
];

// Demo seller monthly sales (Toman) for the seller dashboard chart.
export const SELLER_MONTHS = [
  { label: "مهر", sales: 412000000, orders: 86 },
  { label: "آبان", sales: 498000000, orders: 104 },
  { label: "آذر", sales: 571000000, orders: 121 },
  { label: "دی", sales: 664000000, orders: 143 },
];

// Demo seller wallet movements (settlements, commission, payouts).
export const WALLET_TRANSACTIONS = [
  { id: "tx-1", title: "تسویه سفارش SH-10518", date: "2026-12-21", amount: 5658000, kind: "in" },
  { id: "tx-2", title: "کمیسیون فروش آذر (۸٪)", date: "2026-12-22", amount: -45680000, kind: "out" },
  { id: "tx-3", title: "برداشت به حساب بانکی نمونه", date: "2026-12-23", amount: -40000000, kind: "out" },
  { id: "tx-4", title: "تسویه سفارش SH-10486", date: "2026-12-06", amount: 46184000, kind: "in" },
  { id: "tx-5", title: "تسویه سفارش SH-10507", date: "2026-12-27", amount: 65780000, kind: "in" },
];

// Demo buyer saved addresses (fictional, no real postal codes).
export const PANEL_ADDRESSES = [
  { id: "addr-1", title: "خانه", city: "تهران", address: "خیابان نمونه، کوچه‌ی بهار، پلاک ۱۲، واحد ۳", postalCode: "۱۱۱۱۱۱۱۱۱۱", receiver: "سارا محمدی", isDefault: true },
  { id: "addr-2", title: "محل کار", city: "تهران", address: "بلوار نمایشی، ساختمان شاپینو، طبقه‌ی دوم", postalCode: "۲۲۲۲۲۲۲۲۲۲", receiver: "سارا محمدی", isDefault: false },
];

// Demo buyer favorite product ids from the sample catalog.
export const PANEL_FAVORITE_IDS = ["p-nova-x14-pro", "p-sonica-pro", "p-vita-watch-s3", "p-lotus-barista", "p-ava-buds", "p-hirad-controller"];

// Short panel notifications shown on dashboards.
export const PANEL_NOTIFICATIONS = {
  admin: ["۳ درخواست فروشندگی در انتظار بررسی است", "سفارش SH-10512 آماده‌ی پردازش است", "موجودی ۲ کالا به صفر رسیده است"],
  seller: ["سفارش جدید SH-10521 ثبت شد", "تسویه‌ی آذر به کیف پول اضافه شد", "موجودی «تبلت نوا پد» رو به اتمام است"],
  buyer: ["سفارش SH-10521 در حال ارسال است", "۱٬۲۵۰٬۰۰۰ تومان اعتبار کیف پول داری", "هدفون سونیکا پرو شگفت‌انگیز شد"],
};
