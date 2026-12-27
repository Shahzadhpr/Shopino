// Demo sample catalog for the self-contained Shopino v2 presentation.
// Everything here is fictional sample data (brands, sellers, prices) so the
// storefront renders richly with no backend; services read it through the
// same async interface a real API client would expose later.
// Later sections add sibling modules in src/data/ (users, orders, comments,
// blog, admin) reusing these seller/product/category ids.

// Sample sellers: multi-vendor offers on products reference these ids.
export const SAMPLE_SELLERS = [
  { id: "seller-shopino", name: "شاپینو", city: "تهران", rating: 4.9, salesCount: 18400, joinedAt: "2023-04-12", isOfficial: true },
  { id: "seller-techland", name: "تک‌لند", city: "تهران", rating: 4.7, salesCount: 9200, joinedAt: "2023-09-03" },
  { id: "seller-digipars", name: "دیجی‌پارس", city: "مشهد", rating: 4.6, salesCount: 6100, joinedAt: "2024-01-20" },
  { id: "seller-mobilecenter", name: "موبایل‌سنتر", city: "اصفهان", rating: 4.5, salesCount: 4800, joinedAt: "2024-03-15" },
  { id: "seller-modern-home", name: "خانه‌ی مدرن", city: "شیراز", rating: 4.8, salesCount: 3900, joinedAt: "2024-05-08" },
  { id: "seller-beautyland", name: "زیبایی‌لند", city: "کرج", rating: 4.7, salesCount: 5200, joinedAt: "2023-11-27" },
  { id: "seller-sportplus", name: "اسپورت‌پلاس", city: "تبریز", rating: 4.6, salesCount: 3100, joinedAt: "2024-07-19" },
  { id: "seller-gamestore", name: "گیم‌استور", city: "تهران", rating: 4.8, salesCount: 7600, joinedAt: "2023-06-30" },
  { id: "seller-laptopyar", name: "لپ‌تاپ‌یار", city: "تهران", rating: 4.7, salesCount: 4400, joinedAt: "2024-02-11" },
  { id: "seller-sound", name: "صدای برتر", city: "قم", rating: 4.5, salesCount: 2600, joinedAt: "2024-10-05" },
];

// Sample brands shown in the home brands strip (fictional wordmarks).
export const SAMPLE_BRANDS = [
  { id: "brand-nova", nameFa: "نوا", nameEn: "NOVA" },
  { id: "brand-parstech", nameFa: "پارس‌تک", nameEn: "ParsTech" },
  { id: "brand-aria", nameFa: "آریا", nameEn: "ARIA" },
  { id: "brand-sonica", nameFa: "سونیکا", nameEn: "SONICA" },
  { id: "brand-vita", nameFa: "ویتا", nameEn: "VITA" },
  { id: "brand-caspian", nameFa: "کاسپین", nameEn: "CASPIAN" },
  { id: "brand-mehr", nameFa: "مهر", nameEn: "MEHR" },
  { id: "brand-lotus", nameFa: "لوتوس", nameEn: "LOTUS" },
  { id: "brand-ava", nameFa: "آوا", nameEn: "AVA" },
  { id: "brand-radin", nameFa: "رادین", nameEn: "RADIN" },
  { id: "brand-hirad", nameFa: "هیراد", nameEn: "HIRAD" },
  { id: "brand-niloofar", nameFa: "نیلوفر", nameEn: "NILOOFAR" },
];

// Sample category tree: 8 roots, each with sub-categories products attach to.
export const SAMPLE_CATEGORIES = [
  {
    id: "cat-mobile", title: "موبایل", slug: "mobile", iconKey: "mobile",
    tagline: "گوشی و تبلت روز دنیا", gradient: ["#0f766e", "#14b8a6"],
    subCategories: [
      { id: "sub-smartphone", title: "گوشی هوشمند", slug: "smartphone" },
      { id: "sub-tablet", title: "تبلت", slug: "tablet" },
      { id: "sub-mobile-accessories", title: "لوازم جانبی موبایل", slug: "mobile-accessories" },
    ],
  },
  {
    id: "cat-laptop", title: "لپ‌تاپ", slug: "laptop", iconKey: "laptop",
    tagline: "برای کار، درس و بازی", gradient: ["#0b5e57", "#269684"],
    subCategories: [
      { id: "sub-gaming-laptop", title: "لپ‌تاپ گیمینگ", slug: "gaming-laptop" },
      { id: "sub-office-laptop", title: "لپ‌تاپ اداری", slug: "office-laptop" },
      { id: "sub-monitor", title: "مانیتور و لوازم جانبی", slug: "monitor" },
    ],
  },
  {
    id: "cat-audio", title: "هدفون و صوتی", slug: "audio", iconKey: "audio",
    tagline: "صدای شفاف، بی‌سیم و راحت", gradient: ["#f04e2c", "#ff8a6b"],
    subCategories: [
      { id: "sub-headphone", title: "هدفون", slug: "headphone" },
      { id: "sub-earbuds", title: "هندزفری بی‌سیم", slug: "earbuds" },
      { id: "sub-speaker", title: "اسپیکر", slug: "speaker" },
    ],
  },
  {
    id: "cat-watch", title: "ساعت هوشمند", slug: "smartwatch", iconKey: "watch",
    tagline: "سلامتی و اعلان، روی مچ شما", gradient: ["#33505e", "#0f766e"],
    subCategories: [
      { id: "sub-smartwatch", title: "ساعت هوشمند", slug: "smartwatch" },
      { id: "sub-band", title: "مچ‌بند هوشمند", slug: "band" },
      { id: "sub-watch-accessories", title: "بند و لوازم جانبی", slug: "watch-accessories" },
    ],
  },
  {
    id: "cat-home", title: "خانه و آشپزخانه", slug: "home-kitchen", iconKey: "home",
    tagline: "خانه‌ای هوشمندتر و راحت‌تر", gradient: ["#cc3d20", "#ff6b4a"],
    subCategories: [
      { id: "sub-kitchen-appliance", title: "لوازم برقی آشپزخانه", slug: "kitchen-appliance" },
      { id: "sub-coffee", title: "قهوه و نوشیدنی", slug: "coffee" },
      { id: "sub-cleaning", title: "نظافت و نگهداری", slug: "cleaning" },
    ],
  },
  {
    id: "cat-beauty", title: "زیبایی و سلامت", slug: "beauty", iconKey: "beauty",
    tagline: "مراقبت روزانه با خیال راحت", gradient: ["#ff6b4a", "#ffb199"],
    subCategories: [
      { id: "sub-skincare", title: "مراقبت پوست", slug: "skincare" },
      { id: "sub-haircare", title: "مراقبت مو", slug: "haircare" },
      { id: "sub-perfume", title: "عطر و ادکلن", slug: "perfume" },
    ],
  },
  {
    id: "cat-sport", title: "ورزشی", slug: "sport", iconKey: "sport",
    tagline: "برای هر روز فعال‌تر", gradient: ["#0a4a45", "#4db3a4"],
    subCategories: [
      { id: "sub-fitness", title: "تجهیزات بدنسازی", slug: "fitness" },
      { id: "sub-bike", title: "دوچرخه و اسکوتر", slug: "bike" },
      { id: "sub-sportswear", title: "پوشاک و کفش ورزشی", slug: "sportswear" },
    ],
  },
  {
    id: "cat-gaming", title: "گیمینگ", slug: "gaming", iconKey: "gaming",
    tagline: "کنسول، دسته و تجهیزات بازی", gradient: ["#0b1f2a", "#0f766e"],
    subCategories: [
      { id: "sub-console", title: "کنسول بازی", slug: "console" },
      { id: "sub-controller", title: "دسته و لوازم جانبی", slug: "controller" },
      { id: "sub-gaming-chair", title: "صندلی و میز گیمینگ", slug: "gaming-chair" },
    ],
  },
];

// Sample products: prices are Toman; each offer is one seller's price/stock.
// `art` + `palette` drive the generated local SVG product visuals.
export const SAMPLE_PRODUCTS = [
  {
    id: "p-nova-x14-pro", name: "گوشی موبایل نوا X14 پرو ظرفیت ۲۵۶ گیگابایت", brand: "نوا",
    categoryId: "cat-mobile", subCategoryId: "sub-smartphone", art: "phone",
    palette: ["#effaf7", "#b2e4da", "#0f766e", "#ff6b4a"], discount: 18, rating: 4.8,
    commentCount: 342, salesCount: 5210, createdAt: "2026-12-20", amazing: true,
    description: "پرچم‌دار نوا با نمایشگر ۱۲۰ هرتزی، دوربین ۱۰۸ مگاپیکسلی و شارژ سریع ۶۷ واتی؛ انتخابی مطمئن برای عکاسی و بازی.",
    colors: [{ name: "سبز اقیانوسی", hex: "#0f766e" }, { name: "مشکی", hex: "#0b1f2a" }, { name: "نقره‌ای", hex: "#c9d4d1" }],
    customFields: { "حافظه داخلی": "۲۵۶ گیگابایت", "حافظه رم": "۱۲ گیگابایت", "دوربین اصلی": "۱۰۸ مگاپیکسل", "باتری": "۵۱۰۰ میلی‌آمپر", "نمایشگر": "۶٫۷ اینچ ۱۲۰ هرتز" },
    tags: ["پرچم‌دار", "دوربین قوی", "شارژ سریع"],
    sellers: [
      { sellerId: "seller-shopino", price: 48900000, stock: 14 },
      { sellerId: "seller-mobilecenter", price: 49500000, stock: 6 },
      { sellerId: "seller-techland", price: 50200000, stock: 9 },
    ],
  },
  {
    id: "p-aria-a55", name: "گوشی موبایل آریا A55 ظرفیت ۱۲۸ گیگابایت", brand: "آریا",
    categoryId: "cat-mobile", subCategoryId: "sub-smartphone", art: "phone",
    palette: ["#fff3ef", "#ffc9b8", "#f04e2c", "#0f766e"], discount: 12, rating: 4.5,
    commentCount: 187, salesCount: 3980, createdAt: "2026-12-14", amazing: false,
    description: "میان‌رده‌ای خوش‌قیمت با باتری بزرگ و دوربین دوگانه؛ برای استفاده روزمره و شبکه‌های اجتماعی عالی است.",
    colors: [{ name: "مرجانی", hex: "#ff6b4a" }, { name: "آبی تیره", hex: "#33505e" }],
    customFields: { "حافظه داخلی": "۱۲۸ گیگابایت", "حافظه رم": "۸ گیگابایت", "دوربین اصلی": "۵۰ مگاپیکسل", "باتری": "۵۰۰۰ میلی‌آمپر" },
    tags: ["میان‌رده", "باتری قوی"],
    sellers: [
      { sellerId: "seller-digipars", price: 18400000, stock: 22 },
      { sellerId: "seller-mobilecenter", price: 18900000, stock: 0 },
      { sellerId: "seller-shopino", price: 19100000, stock: 11 },
    ],
  },
  {
    id: "p-nova-pad-11", name: "تبلت نوا پد ۱۱ اینچ ظرفیت ۱۲۸ گیگابایت", brand: "نوا",
    categoryId: "cat-mobile", subCategoryId: "sub-tablet", art: "tablet",
    palette: ["#effaf7", "#d7f2ec", "#0b5e57", "#ff8a6b"], discount: 9, rating: 4.6,
    commentCount: 96, salesCount: 1640, createdAt: "2026-12-22", amazing: false,
    description: "تبلت سبک با قلم حساس به فشار و نمایشگر ۲٫۸K؛ همراهی ایده‌آل برای درس، طراحی و تماشای فیلم.",
    colors: [{ name: "خاکستری", hex: "#5c6b68" }, { name: "سبز روشن", hex: "#80cfc2" }],
    customFields: { "اندازه نمایشگر": "۱۱ اینچ", "حافظه داخلی": "۱۲۸ گیگابایت", "باتری": "۸۶۰۰ میلی‌آمپر", "قلم": "دارد" },
    tags: ["قلم‌دار", "مناسب دانشجو"],
    sellers: [
      { sellerId: "seller-techland", price: 21900000, stock: 8 },
      { sellerId: "seller-shopino", price: 22400000, stock: 13 },
    ],
  },
  {
    id: "p-parstech-aero-14", name: "لپ‌تاپ پارس‌تک ایرو ۱۴ اینچ Core i7 رم ۱۶", brand: "پارس‌تک",
    categoryId: "cat-laptop", subCategoryId: "sub-office-laptop", art: "laptop",
    palette: ["#effaf7", "#b2e4da", "#0a4a45", "#ff6b4a"], discount: 15, rating: 4.9,
    commentCount: 214, salesCount: 2870, createdAt: "2026-12-18", amazing: true,
    description: "اولترابوک ۱٫۲ کیلویی با بدنه آلومینیومی، SSD یک ترابایتی و شارژدهی ۱۴ ساعته؛ ساخته‌شده برای کار حرفه‌ای.",
    colors: [{ name: "نقره‌ای", hex: "#c9d4d1" }, { name: "سبز تیره", hex: "#083b38" }],
    customFields: { "پردازنده": "Core i7 نسل ۱۳", "حافظه رم": "۱۶ گیگابایت", "حافظه SSD": "۱ ترابایت", "وزن": "۱٫۲ کیلوگرم" },
    tags: ["سبک", "اداری", "شارژدهی بالا"],
    sellers: [
      { sellerId: "seller-laptopyar", price: 68900000, stock: 5 },
      { sellerId: "seller-shopino", price: 69700000, stock: 7 },
      { sellerId: "seller-techland", price: 71200000, stock: 3 },
    ],
  },
  {
    id: "p-hirad-g7", name: "لپ‌تاپ گیمینگ هیراد G7 کارت گرافیک RTX 4060", brand: "هیراد",
    categoryId: "cat-laptop", subCategoryId: "sub-gaming-laptop", art: "laptop",
    palette: ["#e8eef0", "#33505e", "#0b1f2a", "#ff6b4a"], discount: 10, rating: 4.7,
    commentCount: 158, salesCount: 1930, createdAt: "2026-12-10", amazing: false,
    description: "نمایشگر ۱۶۵ هرتزی، خنک‌کننده دوفن و کیبورد RGB؛ قدرت کافی برای بازی‌های روز با فریم بالا.",
    colors: [{ name: "مشکی", hex: "#0b1f2a" }],
    customFields: { "پردازنده": "Core i7 نسل ۱۳", "کارت گرافیک": "RTX 4060", "حافظه رم": "۱۶ گیگابایت", "نمایشگر": "۱۶ اینچ ۱۶۵ هرتز" },
    tags: ["گیمینگ", "فریم بالا"],
    sellers: [
      { sellerId: "seller-gamestore", price: 94500000, stock: 4 },
      { sellerId: "seller-laptopyar", price: 96800000, stock: 2 },
    ],
  },
  {
    id: "p-caspian-monitor-27", name: "مانیتور ۲۷ اینچ کاسپین QHD مدل C27Q", brand: "کاسپین",
    categoryId: "cat-laptop", subCategoryId: "sub-monitor", art: "monitor",
    palette: ["#fff3ef", "#ffe4da", "#cc3d20", "#0f766e"], discount: 22, rating: 4.6,
    commentCount: 121, salesCount: 2210, createdAt: "2026-12-24", amazing: false,
    description: "پنل IPS با دقت رنگ ۹۹٪ sRGB و پایه قابل‌تنظیم؛ برای طراحی، تدوین و میز کار خانگی.",
    colors: [{ name: "مشکی", hex: "#0b1f2a" }, { name: "سفید", hex: "#fafaf7" }],
    customFields: { "اندازه": "۲۷ اینچ", "وضوح": "QHD", "نوع پنل": "IPS", "نرخ نوسازی": "۷۵ هرتز" },
    tags: ["طراحی", "دقت رنگ"],
    sellers: [
      { sellerId: "seller-techland", price: 16800000, stock: 16 },
      { sellerId: "seller-shopino", price: 17200000, stock: 10 },
      { sellerId: "seller-digipars", price: 17500000, stock: 0 },
    ],
  },
  {
    id: "p-sonica-pro", name: "هدفون بی‌سیم سونیکا پرو با نویزکنسلینگ فعال", brand: "سونیکا",
    categoryId: "cat-audio", subCategoryId: "sub-headphone", art: "headphones",
    palette: ["#fff3ef", "#ffc9b8", "#f04e2c", "#0b1f2a"], discount: 28, rating: 4.9,
    commentCount: 486, salesCount: 8740, createdAt: "2026-12-16", amazing: true,
    description: "نویزکنسلینگ تطبیقی، ۴۰ ساعت شارژدهی و بالشتک حافظه‌دار؛ سکوت و صدای شفاف در هر سفر.",
    colors: [{ name: "مرجانی", hex: "#ff6b4a" }, { name: "مشکی", hex: "#0b1f2a" }, { name: "کرم", hex: "#f3e9d2" }],
    customFields: { "نویزکنسلینگ": "فعال ANC", "شارژدهی": "۴۰ ساعت", "بلوتوث": "۵٫۳", "وزن": "۲۴۸ گرم" },
    tags: ["نویزکنسلینگ", "پرفروش"],
    sellers: [
      { sellerId: "seller-sound", price: 8450000, stock: 26 },
      { sellerId: "seller-shopino", price: 8690000, stock: 31 },
      { sellerId: "seller-techland", price: 8950000, stock: 12 },
    ],
  },
  {
    id: "p-ava-buds", name: "هندزفری بی‌سیم آوا بادز مدل Air", brand: "آوا",
    categoryId: "cat-audio", subCategoryId: "sub-earbuds", art: "earbuds",
    palette: ["#effaf7", "#d7f2ec", "#269684", "#ff6b4a"], discount: 20, rating: 4.4,
    commentCount: 263, salesCount: 6920, createdAt: "2026-12-08", amazing: false,
    description: "صدای متعادل، مکالمه شفاف با چهار میکروفون و کیس شارژ سریع؛ همراه همیشگی ورزش و رفت‌وآمد.",
    colors: [{ name: "سفید", hex: "#fafaf7" }, { name: "سبز", hex: "#269684" }],
    customFields: { "شارژدهی کیس": "۳۰ ساعت", "مقاومت": "IPX5", "بلوتوث": "۵٫۳" },
    tags: ["ورزشی", "مکالمه شفاف"],
    sellers: [
      { sellerId: "seller-shopino", price: 1980000, stock: 48 },
      { sellerId: "seller-sound", price: 2050000, stock: 35 },
    ],
  },
  {
    id: "p-sonica-boom", name: "اسپیکر قابل‌حمل سونیکا بوم ضدآب", brand: "سونیکا",
    categoryId: "cat-audio", subCategoryId: "sub-speaker", art: "speaker",
    palette: ["#e8eef0", "#80cfc2", "#0b5e57", "#ffb199"], discount: 16, rating: 4.5,
    commentCount: 174, salesCount: 4310, createdAt: "2026-12-21", amazing: false,
    description: "بیس عمیق ۳۰ واتی و بدنه ضدآب IP67؛ مهمانی و طبیعت‌گردی بدون نگرانی از شارژ تا ۱۸ ساعت.",
    colors: [{ name: "سبز تیره", hex: "#0b5e57" }, { name: "نارنجی", hex: "#ff8a6b" }],
    customFields: { "توان خروجی": "۳۰ وات", "شارژدهی": "۱۸ ساعت", "مقاومت": "IP67" },
    tags: ["ضدآب", "بیس قوی"],
    sellers: [
      { sellerId: "seller-sound", price: 3450000, stock: 19 },
      { sellerId: "seller-digipars", price: 3590000, stock: 14 },
      { sellerId: "seller-shopino", price: 3650000, stock: 22 },
    ],
  },
  {
    id: "p-vita-watch-s2", name: "ساعت هوشمند ویتا واچ S2 نمایشگر AMOLED", brand: "ویتا",
    categoryId: "cat-watch", subCategoryId: "sub-smartwatch", art: "watch",
    palette: ["#effaf7", "#b2e4da", "#0f766e", "#ff6b4a"], discount: 24, rating: 4.8,
    commentCount: 391, salesCount: 7630, createdAt: "2026-12-19", amazing: true,
    description: "سنجش ضربان قلب و اکسیژن خون، GPS داخلی و ۱۴ روز شارژدهی؛ مربی سلامتی روی مچ شما.",
    colors: [{ name: "سبز", hex: "#0f766e" }, { name: "مشکی", hex: "#0b1f2a" }, { name: "صورتی", hex: "#ffb199" }],
    customFields: { "نمایشگر": "AMOLED ۱٫۴۳ اینچ", "شارژدهی": "۱۴ روز", "GPS": "دارد", "مقاومت": "5ATM" },
    tags: ["سلامتی", "GPS"],
    sellers: [
      { sellerId: "seller-shopino", price: 5950000, stock: 28 },
      { sellerId: "seller-techland", price: 6150000, stock: 17 },
      { sellerId: "seller-mobilecenter", price: 6290000, stock: 9 },
    ],
  },
  {
    id: "p-vita-fit-band", name: "مچ‌بند هوشمند ویتا فیت مدل ۸", brand: "ویتا",
    categoryId: "cat-watch", subCategoryId: "sub-band", art: "band",
    palette: ["#fff3ef", "#ffe4da", "#ff6b4a", "#0f766e"], discount: 14, rating: 4.3,
    commentCount: 208, salesCount: 5840, createdAt: "2026-12-06", amazing: false,
    description: "سبک و باریک با پایش خواب و ۱۲۰ حالت ورزشی؛ شروعی ساده برای ردیابی فعالیت روزانه.",
    colors: [{ name: "مرجانی", hex: "#ff6b4a" }, { name: "مشکی", hex: "#0b1f2a" }],
    customFields: { "نمایشگر": "۱٫۶۲ اینچ", "شارژدهی": "۱۶ روز", "حالت ورزشی": "۱۲۰ حالت" },
    tags: ["سبک", "پایش خواب"],
    sellers: [
      { sellerId: "seller-digipars", price: 1490000, stock: 54 },
      { sellerId: "seller-shopino", price: 1550000, stock: 40 },
    ],
  },
  {
    id: "p-radin-classic-watch", name: "ساعت هوشمند رادین کلاسیک بند چرمی", brand: "رادین",
    categoryId: "cat-watch", subCategoryId: "sub-smartwatch", art: "watch",
    palette: ["#f7f1e5", "#e8d9bd", "#8a6d3b", "#0b1f2a"], discount: 8, rating: 4.6,
    commentCount: 87, salesCount: 1320, createdAt: "2026-12-23", amazing: false,
    description: "ظاهر کلاسیک با بند چرم طبیعی و امکانات هوشمند کامل؛ برای استایل رسمی و روزمره.",
    colors: [{ name: "قهوه‌ای", hex: "#8a6d3b" }, { name: "مشکی", hex: "#0b1f2a" }],
    customFields: { "جنس بند": "چرم طبیعی", "نمایشگر": "AMOLED گرد", "شارژدهی": "۱۰ روز" },
    tags: ["کلاسیک", "چرمی"],
    sellers: [
      { sellerId: "seller-techland", price: 11200000, stock: 6 },
      { sellerId: "seller-shopino", price: 11500000, stock: 8 },
    ],
  },
  {
    id: "p-lotus-barista", name: "قهوه‌ساز اسپرسو لوتوس باریستا ۱۵ بار", brand: "لوتوس",
    categoryId: "cat-home", subCategoryId: "sub-coffee", art: "coffee",
    palette: ["#f7f1e5", "#e8d9bd", "#33505e", "#ff6b4a"], discount: 19, rating: 4.7,
    commentCount: 229, salesCount: 3480, createdAt: "2026-12-15", amazing: false,
    description: "پمپ ۱۵ بار و نازل بخار حرفه‌ای برای اسپرسو و کاپوچینوی کافه‌ای در خانه.",
    colors: [{ name: "استیل", hex: "#c9d4d1" }, { name: "مشکی", hex: "#0b1f2a" }],
    customFields: { "فشار پمپ": "۱۵ بار", "مخزن آب": "۱٫۵ لیتر", "نازل بخار": "دارد" },
    tags: ["اسپرسو", "کافه خانگی"],
    sellers: [
      { sellerId: "seller-modern-home", price: 9850000, stock: 12 },
      { sellerId: "seller-shopino", price: 10100000, stock: 15 },
      { sellerId: "seller-digipars", price: 10400000, stock: 7 },
    ],
  },
  {
    id: "p-mehr-robot-vacuum", name: "جاروبرقی رباتیک مهر مدل R9 نقشه‌برداری لیزری", brand: "مهر",
    categoryId: "cat-home", subCategoryId: "sub-cleaning", art: "robot",
    palette: ["#effaf7", "#d7f2ec", "#0b5e57", "#ff8a6b"], discount: 26, rating: 4.8,
    commentCount: 318, salesCount: 4920, createdAt: "2026-12-17", amazing: true,
    description: "مکش ۵۰۰۰ پاسکال، تی‌کشی همزمان و کنترل با اپلیکیشن؛ خانه تمیز بدون دخالت شما.",
    colors: [{ name: "سفید", hex: "#fafaf7" }, { name: "مشکی", hex: "#0b1f2a" }],
    customFields: { "قدرت مکش": "۵۰۰۰ پاسکال", "شارژدهی": "۱۸۰ دقیقه", "نقشه‌برداری": "لیزری LiDAR" },
    tags: ["هوشمند", "تی‌کشی"],
    sellers: [
      { sellerId: "seller-modern-home", price: 17900000, stock: 9 },
      { sellerId: "seller-shopino", price: 18400000, stock: 11 },
    ],
  },
  {
    id: "p-lotus-kettle", name: "کتری برقی لوتوس ۱٫۷ لیتری بدنه استیل", brand: "لوتوس",
    categoryId: "cat-home", subCategoryId: "sub-kitchen-appliance", art: "kettle",
    palette: ["#fff3ef", "#ffc9b8", "#cc3d20", "#33505e"], discount: 11, rating: 4.4,
    commentCount: 143, salesCount: 6110, createdAt: "2026-12-05", amazing: false,
    description: "جوش سریع ۲۲۰۰ واتی با قطع خودکار و فیلتر رسوب؛ چای همیشه سر وقت آماده است.",
    colors: [{ name: "استیل", hex: "#c9d4d1" }],
    customFields: { "ظرفیت": "۱٫۷ لیتر", "توان": "۲۲۰۰ وات", "قطع خودکار": "دارد" },
    tags: ["جوش سریع"],
    sellers: [
      { sellerId: "seller-shopino", price: 1290000, stock: 63 },
      { sellerId: "seller-modern-home", price: 1350000, stock: 44 },
    ],
  },
  {
    id: "p-niloofar-serum", name: "سرم ویتامین C نیلوفر روشن‌کننده پوست ۳۰ میل", brand: "نیلوفر",
    categoryId: "cat-beauty", subCategoryId: "sub-skincare", art: "bottle",
    palette: ["#fff6ec", "#ffe4c7", "#e08a3c", "#0f766e"], discount: 32, rating: 4.6,
    commentCount: 502, salesCount: 12480, createdAt: "2026-12-12", amazing: false,
    description: "ویتامین C پایدار ۱۵٪ برای شفافیت و یکدستی رنگ پوست؛ مناسب انواع پوست، بدون عطر.",
    colors: [{ name: "کهربایی", hex: "#e08a3c" }],
    customFields: { "حجم": "۳۰ میلی‌لیتر", "نوع پوست": "همه انواع", "ترکیب فعال": "ویتامین C ۱۵٪" },
    tags: ["روشن‌کننده", "بدون عطر"],
    sellers: [
      { sellerId: "seller-beautyland", price: 685000, stock: 120 },
      { sellerId: "seller-shopino", price: 720000, stock: 95 },
      { sellerId: "seller-digipars", price: 745000, stock: 60 },
    ],
  },
  {
    id: "p-ava-hairdryer", name: "سشوار حرفه‌ای آوا موتور BLDC یونی", brand: "آوا",
    categoryId: "cat-beauty", subCategoryId: "sub-haircare", art: "hairdryer",
    palette: ["#fdf0f3", "#f6cdd8", "#c2436b", "#0b1f2a"], discount: 17, rating: 4.7,
    commentCount: 196, salesCount: 3740, createdAt: "2026-12-25", amazing: false,
    description: "خشک‌کردن سریع با هوای یونی و کنترل دمای هوشمند؛ موی براق بدون آسیب حرارتی.",
    colors: [{ name: "صورتی", hex: "#f6cdd8" }, { name: "سفید", hex: "#fafaf7" }],
    customFields: { "توان": "۱۶۰۰ وات", "موتور": "BLDC", "حالت دما": "۴ حالت" },
    tags: ["یونی", "سبک"],
    sellers: [
      { sellerId: "seller-beautyland", price: 2980000, stock: 23 },
      { sellerId: "seller-shopino", price: 3090000, stock: 18 },
    ],
  },
  {
    id: "p-mehr-perfume", name: "ادکلن مهر مدل شب‌های تهران ۱۰۰ میل", brand: "مهر",
    categoryId: "cat-beauty", subCategoryId: "sub-perfume", art: "perfume",
    palette: ["#eceef5", "#c3cbe0", "#33505e", "#e08a3c"], discount: 21, rating: 4.5,
    commentCount: 264, salesCount: 2890, createdAt: "2026-12-09", amazing: false,
    description: "رایحه گرم چوبی با نت‌های زعفران و کهربا؛ ماندگاری بالا برای شب‌های خاص.",
    colors: [{ name: "سرمه‌ای", hex: "#33505e" }],
    customFields: { "حجم": "۱۰۰ میلی‌لیتر", "طبع": "گرم و چوبی", "ماندگاری": "۸ تا ۱۲ ساعت" },
    tags: ["ماندگاری بالا"],
    sellers: [
      { sellerId: "seller-beautyland", price: 2450000, stock: 31 },
      { sellerId: "seller-shopino", price: 2590000, stock: 26 },
    ],
  },
  {
    id: "p-radin-dumbbell", name: "دمبل قابل‌تنظیم رادین ۲۴ کیلویی", brand: "رادین",
    categoryId: "cat-sport", subCategoryId: "sub-fitness", art: "dumbbell",
    palette: ["#e8eef0", "#b9cdd4", "#33505e", "#ff6b4a"], discount: 13, rating: 4.7,
    commentCount: 132, salesCount: 2140, createdAt: "2026-12-13", amazing: false,
    description: "پنج وزنه در یک دمبل با چرخش سریع دسته؛ باشگاه خانگی جمع‌وجور برای همه سطح‌ها.",
    colors: [{ name: "مشکی", hex: "#0b1f2a" }],
    customFields: { "بازه وزن": "۲٫۵ تا ۲۴ کیلوگرم", "جنس": "فولاد و ABS", "تنظیم": "چرخشی سریع" },
    tags: ["باشگاه خانگی"],
    sellers: [
      { sellerId: "seller-sportplus", price: 6850000, stock: 15 },
      { sellerId: "seller-shopino", price: 6990000, stock: 10 },
    ],
  },
  {
    id: "p-caspian-bike", name: "دوچرخه شهری کاسپین سایز ۲۸ دنده‌ای", brand: "کاسپین",
    categoryId: "cat-sport", subCategoryId: "sub-bike", art: "bike",
    palette: ["#effaf7", "#b2e4da", "#0f766e", "#f04e2c"], discount: 7, rating: 4.4,
    commentCount: 74, salesCount: 860, createdAt: "2026-12-26", amazing: false,
    description: "فریم آلومینیومی سبک و ۲۱ دنده شیمانو؛ رفت‌وآمد شهری نرم و بی‌دردسر.",
    colors: [{ name: "سبز", hex: "#0f766e" }, { name: "خاکستری", hex: "#5c6b68" }],
    customFields: { "سایز چرخ": "۲۸ اینچ", "جنس فریم": "آلومینیوم", "تعداد دنده": "۲۱ دنده" },
    tags: ["شهری", "سبک"],
    sellers: [
      { sellerId: "seller-sportplus", price: 14800000, stock: 5 },
      { sellerId: "seller-shopino", price: 15200000, stock: 4 },
    ],
  },
  {
    id: "p-vita-runner", name: "کفش رانینگ ویتا مدل فلکس‌پرو", brand: "ویتا",
    categoryId: "cat-sport", subCategoryId: "sub-sportswear", art: "shoes",
    palette: ["#fff3ef", "#ffc9b8", "#ff6b4a", "#0b5e57"], discount: 30, rating: 4.8,
    commentCount: 428, salesCount: 9310, createdAt: "2026-12-11", amazing: true,
    description: "زیره فومی برگشت‌پذیر و رویه تنفس‌پذیر؛ هر قدم سبک‌تر از قدم قبل.",
    colors: [{ name: "مرجانی", hex: "#ff6b4a" }, { name: "مشکی", hex: "#0b1f2a" }, { name: "سفید", hex: "#fafaf7" }],
    customFields: { "کاربری": "رانینگ", "جنس رویه": "مش تنفس‌پذیر", "وزن": "۲۴۰ گرم" },
    tags: ["رانینگ", "سبک"],
    sellers: [
      { sellerId: "seller-sportplus", price: 3890000, stock: 42 },
      { sellerId: "seller-shopino", price: 3990000, stock: 37 },
      { sellerId: "seller-digipars", price: 4150000, stock: 20 },
    ],
  },
  {
    id: "p-nova-play-console", name: "کنسول بازی نوا پلی ۵ ظرفیت ۱ ترابایت", brand: "نوا",
    categoryId: "cat-gaming", subCategoryId: "sub-console", art: "console",
    palette: ["#e8eef0", "#33505e", "#0b1f2a", "#14b8a6"], discount: 12, rating: 4.9,
    commentCount: 613, salesCount: 6840, createdAt: "2026-12-07", amazing: true,
    description: "گرافیک 4K با نرخ ۱۲۰ فریم و SSD فوق‌سریع؛ دنیای بازی نسل جدید با دسته لمسی.",
    colors: [{ name: "سفید", hex: "#fafaf7" }, { name: "مشکی", hex: "#0b1f2a" }],
    customFields: { "حافظه": "۱ ترابایت SSD", "خروجی تصویر": "4K ۱۲۰ هرتز", "دسته": "بی‌سیم لمسی" },
    tags: ["نسل جدید", "4K"],
    sellers: [
      { sellerId: "seller-gamestore", price: 42900000, stock: 8 },
      { sellerId: "seller-shopino", price: 43800000, stock: 6 },
      { sellerId: "seller-techland", price: 44500000, stock: 3 },
    ],
  },
  {
    id: "p-hirad-controller", name: "دسته بازی بی‌سیم هیراد پرو", brand: "هیراد",
    categoryId: "cat-gaming", subCategoryId: "sub-controller", art: "controller",
    palette: ["#effaf7", "#80cfc2", "#0a4a45", "#ff6b4a"], discount: 23, rating: 4.6,
    commentCount: 287, salesCount: 5120, createdAt: "2026-12-23", amazing: false,
    description: "آنالوگ‌های هال‌افکت ضد دریفت و ۴۰ ساعت شارژدهی؛ کنترل دقیق در هر نبرد.",
    colors: [{ name: "سبز تیره", hex: "#0a4a45" }, { name: "سفید", hex: "#fafaf7" }],
    customFields: { "اتصال": "بلوتوث و USB-C", "شارژدهی": "۴۰ ساعت", "آنالوگ": "هال‌افکت" },
    tags: ["ضد دریفت"],
    sellers: [
      { sellerId: "seller-gamestore", price: 3290000, stock: 34 },
      { sellerId: "seller-shopino", price: 3390000, stock: 29 },
    ],
  },
  {
    id: "p-hirad-chair", name: "صندلی گیمینگ هیراد ارگونومیک مدل X", brand: "هیراد",
    categoryId: "cat-gaming", subCategoryId: "sub-gaming-chair", art: "chair",
    palette: ["#fdf0f3", "#f6cdd8", "#0b1f2a", "#ff6b4a"], discount: 18, rating: 4.5,
    commentCount: 109, salesCount: 1470, createdAt: "2026-12-04", amazing: false,
    description: "پشتی قابل‌تنظیم ۱۸۰ درجه و بالشتک گردنی مموری؛ ساعت‌ها بازی بدون خستگی.",
    colors: [{ name: "مشکی و مرجانی", hex: "#ff6b4a" }],
    customFields: { "جنس روکش": "چرم مصنوعی", "تحمل وزن": "۱۵۰ کیلوگرم", "دسته": "قابل‌تنظیم سه‌بعدی" },
    tags: ["ارگونومیک"],
    sellers: [
      { sellerId: "seller-gamestore", price: 11900000, stock: 7 },
      { sellerId: "seller-shopino", price: 12200000, stock: 5 },
    ],
  },
];

// Sample hero banners: rotating main-panel copy for the home hero.
export const SAMPLE_BANNERS = [
  {
    id: "banner-festival", badge: "جشنواره فروش شاپینو",
    title: "تا ۳۲٪ تخفیف روی کالاهای منتخب",
    subtitle: "از گوشی و لپ‌تاپ تا لوازم خانه؛ قیمت چند فروشنده را کنار هم ببینید و بهترین را انتخاب کنید.",
    ctaText: "مشاهده پیشنهادها", href: "#offers",
  },
  {
    id: "banner-digital", badge: "کالای دیجیتال",
    title: "جدیدترین گوشی‌ها و لپ‌تاپ‌های روز",
    subtitle: "مشخصات کامل، دیدگاه خریداران و ضمانت اصالت کالا در هر سفارش شاپینو.",
    ctaText: "خرید کالای دیجیتال", href: "/?category=cat-mobile#products",
  },
  {
    id: "banner-home", badge: "خانه و آشپزخانه",
    title: "خانه‌ای هوشمندتر، زندگی راحت‌تر",
    subtitle: "جاروبرقی رباتیک، قهوه‌ساز و لوازم برقی منتخب با ارسال سریع به سراسر کشور.",
    ctaText: "مشاهده لوازم خانه", href: "/?category=cat-home#products",
  },
];

// Sample promo banners: secondary strips reused by later sections.
export const SAMPLE_PROMO_BANNERS = [
  { id: "promo-shipping", title: "ارسال رایگان سفارش‌های بالای ۵۰۰ هزار تومان", href: "#offers" },
  { id: "promo-return", title: "۷ روز ضمانت بازگشت بدون قید و شرط", href: "#faq" },
];

// Sample home FAQ entries (accordion content).
export const SAMPLE_FAQS = [
  { id: "faq-buy", label: "چطور در شاپینو خرید کنم؟", content: "محصول موردنظرتان را انتخاب کنید، از میان فروشنده‌ها بهترین پیشنهاد را به سبد خرید اضافه کنید و بعد از ورود با شماره موبایل و کد یک‌بارمصرف، نشانی ارسال را مشخص و سفارش را ثبت کنید." },
  { id: "faq-sellers", label: "چرا یک محصول چند قیمت دارد؟", content: "شاپینو بازار چندفروشنده‌ای است؛ هر فروشنده قیمت و موجودی خودش را ثبت می‌کند و شما می‌توانید ارزان‌ترین پیشنهاد موجود یا فروشنده با امتیاز بالاتر را انتخاب کنید." },
  { id: "faq-shipping", label: "هزینه و زمان ارسال چقدر است؟", content: "سفارش‌های بالای ۵۰۰ هزار تومان رایگان ارسال می‌شوند. زمان تحویل بسته به شهر مقصد بین ۱ تا ۴ روز کاری است و پیش از پرداخت در فاکتور سبد خرید نمایش داده می‌شود." },
  { id: "faq-return", label: "امکان بازگشت کالا وجود دارد؟", content: "بله؛ تا ۷ روز پس از تحویل، در صورت مغایرت کالا با توضیحات صفحه محصول یا آسیب در حمل، می‌توانید از طریق صفحه تماس با ما درخواست بازگشت ثبت کنید." },
  { id: "faq-warranty", label: "کالاها گارانتی دارند؟", content: "کالاهای دیجیتال با گارانتی معتبر شرکتی عرضه می‌شوند و مدت و شرایط آن در صفحه هر محصول و فاکتور خرید درج می‌شود." },
  { id: "faq-track", label: "چطور از وضعیت سفارشم مطلع شوم؟", content: "بعد از ثبت سفارش، وضعیت آن در پنل کاربری قابل مشاهده است و تغییرات مهم از طریق پیامک اطلاع‌رسانی می‌شود." },
];
