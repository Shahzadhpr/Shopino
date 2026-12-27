// Seller demo panel + onboarding: dashboard, own products (add/edit
// locally), orders, sales report and wallet — fictional sample data only.
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import {
  TbBuildingStore,
  TbCircleCheck,
  TbClipboardList,
  TbCoin,
  TbPackage,
  TbPencil,
  TbPlus,
  TbShieldCheck,
  TbStarFilled,
  TbTrash,
  TbTrendingUp,
  TbWallet,
  TbX,
} from "react-icons/tb";
import { SAMPLE_CATEGORIES } from "@/data/sampleCatalog";
import {
  DEMO_SELLER_ID,
  PANEL_NOTIFICATIONS,
  PANEL_ORDERS,
  PANEL_SELLERS,
  PANEL_USERS,
  SELLER_MONTHS,
  WALLET_TRANSACTIONS,
} from "@/data/samplePanels";
import { formatPrice, toFa } from "@/lib/format";
import { normalizeDigits } from "@/lib/digits";
import {
  ORDER_STATUS,
  categoryTitle,
  filterRows,
  nextOrderStatus,
  sanitizePlainText,
  sellerOrders,
  sellerProductRows,
  validateSellerProduct,
  validateSellerRegistration,
} from "@/lib/panelData";
import Logo from "@/Components/Common/Logo";
import {
  Badge,
  BarChart,
  Field,
  FilterPills,
  PageHead,
  PanelCard,
  ResponsiveTable,
  SearchBox,
  StatCard,
  btnCoral,
  btnPrimary,
  btnSoft,
  compactToman,
  inputCls,
} from "@/Components/Templates/Panels/ui";
import { OrderItems, OrderStatusBadge, faDate } from "@/Components/Templates/Panels/OrderBits";
import { maskPhone, saveSellerApplication } from "@/services/sellerApplicationStore";

// The demo shop presented in the seller panel.
const shop = PANEL_SELLERS.find((seller) => seller.id === DEMO_SELLER_ID);
// Buyer display name lookup for order rows.
const buyerName = (id) => PANEL_USERS.find((user) => user.id === id)?.name ?? "کاربر نمونه";
// localStorage key for seller-added demo products (plain text only).
const LOCAL_PRODUCTS_KEY = "shopino-demo-seller-products";

// Read locally added seller products, dropping anything malformed.
const readLocalProducts = () => {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(LOCAL_PRODUCTS_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.id === "string" && typeof item.name === "string")
      .map((item) => ({
        id: item.id,
        name: sanitizePlainText(item.name),
        brand: sanitizePlainText(item.brand || "تک‌لند"),
        categoryId: sanitizePlainText(item.categoryId),
        discount: 0,
        rating: 0,
        salesCount: 0,
        offer: { sellerId: DEMO_SELLER_ID, price: Number(item.price) || 0, stock: Number(item.stock) || 0 },
        isLocal: true,
      }));
  } catch {
    return [];
  }
};

// Seller dashboard: sales stats, chart, notifications, recent orders.
export const SellerDashboard = () => {
  const products = sellerProductRows(DEMO_SELLER_ID);
  const orders = sellerOrders(DEMO_SELLER_ID, PANEL_ORDERS);
  const monthSales = SELLER_MONTHS[SELLER_MONTHS.length - 1];
  return (
    <>
      <PageHead
        title="داشبورد فروشگاه تک‌لند"
        subtitle="فروشنده‌ی نمونه‌ی بازارگاه شاپینو — موبایل و لپ‌تاپ، تهران"
        action={<Link to="/seller/products" className={btnPrimary}><TbPlus aria-hidden="true" /> افزودن کالا</Link>}
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard icon={TbCoin} label="فروش این ماه (تومان)" value={compactToman(monthSales.sales)} note="رشد ۱۶٪ نسبت به آذر" />
        <StatCard icon={TbClipboardList} label="سفارش این ماه" value={toFa(monthSales.orders)} note={`${toFa(orders.filter((o) => ["pending", "processing", "shipping"].includes(o.status)).length)} سفارش باز`} coral />
        <StatCard icon={TbPackage} label="کالای فعال من" value={toFa(products.length)} note={`${toFa(products.filter((p) => p.offer.stock <= 5).length)} کالا کم‌موجود`} />
        <StatCard icon={TbWallet} label="موجودی کیف پول (تومان)" value={compactToman(shop.walletBalance)} note={`${compactToman(shop.pendingPayout)} تومان در انتظار تسویه`} coral />
        <StatCard icon={TbStarFilled} label="امتیاز فروشگاه" value={toFa(shop.rating)} note={`از ${toFa(shop.salesCount)} فروش`} />
        <StatCard icon={TbTrendingUp} label="کمیسیون بازارگاه" value={`${toFa(shop.commission)}٪`} note="از هر فروش موفق" />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <BarChart title="فروش ماهانه‌ی فروشگاه (میلیون تومان)" series={SELLER_MONTHS.map((m) => ({ label: m.label, value: Math.round(m.sales / 1e6) }))} />
        <PanelCard className="p-5">
          <h2 className="mb-4 font-bold text-ink">اعلان‌های فروشگاه</h2>
          <ul className="flex flex-col gap-3">
            {PANEL_NOTIFICATIONS.seller.map((note) => (
              <li key={note} className="flex items-start gap-2.5 rounded-2xl bg-brand-50/70 px-4 py-3 text-sm text-ink-soft">
                <TbCircleCheck aria-hidden="true" className="mt-0.5 shrink-0 text-lg text-brand-600" />
                {note}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/seller/orders" className={btnSoft}>سفارش‌ها</Link>
            <Link to="/seller/wallet" className={btnSoft}>کیف پول و تسویه</Link>
            <Link to="/seller/sales" className={btnSoft}>گزارش فروش</Link>
          </div>
        </PanelCard>
      </div>
      <PanelCard className="mt-4 overflow-hidden">
        <h2 className="px-5 pt-5 pb-1 font-bold text-ink">آخرین سفارش‌های فروشگاه</h2>
        <ResponsiveTable
          rows={orders.slice(0, 4)}
          rowKey={(order) => order.id}
          columns={[
            { key: "id", label: "سفارش", render: (o) => <span className="font-bold text-ink" dir="ltr">{o.id}</span> },
            { key: "buyer", label: "خریدار", render: (o) => buyerName(o.userId) },
            { key: "items", label: "اقلام", render: (o) => <OrderItems order={o} /> },
            { key: "total", label: "مبلغ (تومان)", render: (o) => formatPrice(o.total) },
            { key: "status", label: "وضعیت", render: (o) => <OrderStatusBadge status={o.status} /> },
          ]}
          renderCard={(order) => (
            <div className="flex flex-col gap-3">
              <p className="flex items-center gap-2"><span className="font-bold text-ink" dir="ltr">{order.id}</span><OrderStatusBadge status={order.status} /></p>
              <OrderItems order={order} />
            </div>
          )}
        />
      </PanelCard>
    </>
  );
};

// Seller products: own offers with local add/edit/delete (persisted demo).
export const SellerProducts = () => {
  const [localProducts, setLocalProducts] = useState(readLocalProducts);
  const [edits, setEdits] = useState({});
  const [removed, setRemoved] = useState([]);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});

  // Persist only the seller-added demo products in this browser.
  useEffect(() => {
    try {
      window.localStorage.setItem(
        LOCAL_PRODUCTS_KEY,
        JSON.stringify(localProducts.map((p) => ({ id: p.id, name: p.name, brand: p.brand, categoryId: p.categoryId, price: p.offer.price, stock: p.offer.stock }))),
      );
    } catch {
      // Storage unavailable; in-memory demo still works.
    }
  }, [localProducts]);

  const rows = useMemo(() => {
    const base = [...localProducts, ...sellerProductRows(DEMO_SELLER_ID)]
      .filter((product) => !removed.includes(product.id))
      .map((product) => (edits[product.id] ? { ...product, ...edits[product.id], offer: { ...product.offer, ...edits[product.id].offer } } : product));
    return filterRows(base, query, ["name", "brand"]);
  }, [localProducts, edits, removed, query]);

  const openAdd = () => {
    setErrors({});
    setForm({ id: null, name: "", brand: "", categoryId: SAMPLE_CATEGORIES[0].id, price: "", stock: "" });
  };
  const openEdit = (product) => {
    setErrors({});
    setForm({
      id: product.id,
      name: product.name,
      brand: product.brand,
      categoryId: product.categoryId,
      price: String(product.offer.price),
      stock: String(product.offer.stock),
    });
  };
  const submit = (event) => {
    event.preventDefault();
    const found = validateSellerProduct(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    const clean = {
      name: sanitizePlainText(form.name),
      brand: sanitizePlainText(form.brand || "تک‌لند"),
      categoryId: form.categoryId,
      offer: { price: Number(normalizeDigits(form.price)), stock: Number(normalizeDigits(form.stock)) },
    };
    if (form.id && localProducts.some((p) => p.id === form.id)) {
      setLocalProducts((prev) => prev.map((p) => (p.id === form.id ? { ...p, ...clean, offer: { ...p.offer, ...clean.offer } } : p)));
    } else if (form.id) {
      setEdits((prev) => ({ ...prev, [form.id]: clean }));
    } else {
      setLocalProducts((prev) => [
        { id: `local-${Date.now()}`, discount: 0, rating: 0, salesCount: 0, isLocal: true, ...clean, offer: { sellerId: DEMO_SELLER_ID, ...clean.offer } },
        ...prev,
      ]);
    }
    setForm(null);
    toast.success(form.id ? "تغییرات کالا ذخیره شد (نمایشی)" : "کالای جدید به فروشگاه اضافه شد (نمایشی)");
  };
  const remove = (product) => {
    if (product.isLocal) setLocalProducts((prev) => prev.filter((p) => p.id !== product.id));
    else setRemoved((prev) => [...prev, product.id]);
    toast.success("کالا از فروشگاه نمایشی حذف شد");
  };
  const actions = (product) => (
    <span className="flex flex-wrap gap-1.5">
      <button type="button" onClick={() => openEdit(product)} className="flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">
        <TbPencil aria-hidden="true" /> ویرایش
      </button>
      <button type="button" onClick={() => remove(product)} className="flex items-center gap-1 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700">
        <TbTrash aria-hidden="true" /> حذف
      </button>
    </span>
  );
  const title = (product) => (
    <span className="flex items-center gap-3">
      {product.isLocal ? (
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent-50 text-xl text-accent-600"><TbPackage aria-hidden="true" /></span>
      ) : (
        <img src={`${import.meta.env.BASE_URL}assets/products/${product.id}.svg`} alt="" width="48" height="48" loading="lazy" className="size-12 shrink-0 rounded-2xl border border-line object-cover" />
      )}
      <span className="min-w-0">
        <span className="block max-w-72 truncate font-semibold text-ink">{product.name}</span>
        <span className="block text-xs text-muted">{product.brand} — {categoryTitle(product.categoryId)}{product.isLocal ? " — افزوده‌ی شما" : ""}</span>
      </span>
    </span>
  );
  return (
    <>
      <PageHead
        title="کالاهای من"
        subtitle="قیمت و موجودی پیشنهاد شما در بازارگاه؛ افزودن و ویرایش در همین مرورگر می‌ماند"
        action={<button type="button" onClick={openAdd} className={btnPrimary}><TbPlus aria-hidden="true" /> کالای جدید</button>}
      />
      <div className="mb-4">
        <SearchBox value={query} onChange={setQuery} placeholder="جست‌وجوی کالای فروشگاه…" />
      </div>
      {form ? (
        <PanelCard className="mb-4 p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-bold text-ink">{form.id ? "ویرایش کالا" : "افزودن کالای جدید"}</h2>
            <button type="button" onClick={() => setForm(null)} aria-label="بستن فرم" className="flex size-10 items-center justify-center rounded-full border border-line text-lg text-ink-soft">
              <TbX aria-hidden="true" />
            </button>
          </div>
          <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
            <Field label="نام کالا" error={errors.name} className="sm:col-span-2">
              <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="مثلاً هدفون بی‌سیم مدل نمونه" />
            </Field>
            <Field label="برند">
              <input className={inputCls} value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder="نام برند" />
            </Field>
            <Field label="دسته‌بندی" error={errors.categoryId}>
              <select className={inputCls} value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
                {SAMPLE_CATEGORIES.map((category) => (
                  <option key={category.id} value={category.id}>{category.title}</option>
                ))}
              </select>
            </Field>
            <Field label="قیمت شما (تومان)" error={errors.price}>
              <input className={inputCls} inputMode="numeric" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="۲۵۰۰۰۰۰" />
            </Field>
            <Field label="موجودی" error={errors.stock}>
              <input className={inputCls} inputMode="numeric" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="۱۰" />
            </Field>
            <div className="flex flex-wrap gap-2 sm:col-span-2">
              <button type="submit" className={btnPrimary}>{form.id ? "ذخیره‌ی تغییرات" : "افزودن به فروشگاه"}</button>
              <button type="button" onClick={() => setForm(null)} className={btnSoft}>انصراف</button>
            </div>
          </form>
        </PanelCard>
      ) : null}
      <PanelCard className="overflow-hidden">
        <ResponsiveTable
          rows={rows}
          rowKey={(product) => product.id}
          columns={[
            { key: "name", label: "کالا", render: title },
            { key: "price", label: "قیمت شما (تومان)", render: (p) => formatPrice(p.offer.price) },
            { key: "stock", label: "موجودی", render: (p) => <Badge tone={p.offer.stock === 0 ? "rose" : p.offer.stock <= 5 ? "amber" : "teal"}>{toFa(p.offer.stock)}</Badge> },
            { key: "sales", label: "فروش کل کالا", render: (p) => toFa(p.salesCount) },
            { key: "actions", label: "عملیات", render: actions },
          ]}
          renderCard={(product) => (
            <div className="flex flex-col gap-3">
              {title(product)}
              <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
                <span>{formatPrice(product.offer.price)} تومان</span>
                <Badge tone={product.offer.stock <= 5 ? "amber" : "teal"}>موجودی {toFa(product.offer.stock)}</Badge>
              </p>
              {actions(product)}
            </div>
          )}
        />
      </PanelCard>
    </>
  );
};

// Seller orders with status filter and local fulfilment advance.
export const SellerOrders = () => {
  const [orders, setOrders] = useState(() => sellerOrders(DEMO_SELLER_ID, PANEL_ORDERS));
  const [filter, setFilter] = useState("all");
  const rows = orders.filter((order) => filter === "all" || order.status === filter);
  const advance = (order) => {
    const next = nextOrderStatus(order.status);
    if (!next) return;
    setOrders((prev) => prev.map((entry) => (entry.id === order.id ? { ...entry, status: next } : entry)));
    toast.success(`سفارش ${order.id} به «${ORDER_STATUS[next].label}» رفت (نمایشی)`);
  };
  const advanceBtn = (order) =>
    nextOrderStatus(order.status) ? (
      <button type="button" onClick={() => advance(order)} className="rounded-full bg-brand-600 px-3.5 py-1.5 text-xs font-bold text-white">مرحله‌ی بعد</button>
    ) : (
      <span className="text-xs text-muted">—</span>
    );
  return (
    <>
      <PageHead title="سفارش‌های فروشگاه" subtitle="سفارش‌هایی که کالای تک‌لند در آن‌هاست" />
      <div className="mb-4">
        <FilterPills
          label="فیلتر وضعیت سفارش"
          value={filter}
          onChange={setFilter}
          options={[
            { id: "all", label: "همه", count: orders.length },
            ...Object.entries(ORDER_STATUS)
              .map(([id, meta]) => ({ id, label: meta.label, count: orders.filter((o) => o.status === id).length }))
              .filter((option) => option.count > 0),
          ]}
        />
      </div>
      <PanelCard className="overflow-hidden">
        <ResponsiveTable
          rows={rows}
          rowKey={(order) => order.id}
          columns={[
            { key: "id", label: "سفارش", render: (o) => (<span><span className="block font-bold text-ink" dir="ltr">{o.id}</span><span className="block text-xs text-muted">{faDate(o.createdAt)}</span></span>) },
            { key: "buyer", label: "خریدار", render: (o) => `${buyerName(o.userId)} — ${o.city}` },
            { key: "items", label: "اقلام", render: (o) => <OrderItems order={o} /> },
            { key: "total", label: "مبلغ (تومان)", render: (o) => formatPrice(o.total) },
            { key: "status", label: "وضعیت", render: (o) => <OrderStatusBadge status={o.status} /> },
            { key: "actions", label: "عملیات", render: advanceBtn },
          ]}
          renderCard={(order) => (
            <div className="flex flex-col gap-3">
              <p className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-ink" dir="ltr">{order.id}</span>
                <OrderStatusBadge status={order.status} />
                <span className="text-xs text-muted">{buyerName(order.userId)}</span>
              </p>
              <OrderItems order={order} />
              <p className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-ink">{formatPrice(order.total)} تومان</span>
                {advanceBtn(order)}
              </p>
            </div>
          )}
        />
      </PanelCard>
    </>
  );
};

// Seller sales report: monthly bars, best products, commission summary.
export const SellerSales = () => {
  const products = [...sellerProductRows(DEMO_SELLER_ID)].sort((a, b) => b.salesCount - a.salesCount).slice(0, 6);
  const totalSales = SELLER_MONTHS.reduce((sum, month) => sum + month.sales, 0);
  return (
    <>
      <PageHead title="فروش و گزارش" subtitle="روند فروش فروشگاه و پرفروش‌ترین کالاهای شما (نمونه)" />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard icon={TbCoin} label="فروش ۴ ماه اخیر (تومان)" value={compactToman(totalSales)} />
        <StatCard icon={TbClipboardList} label="سفارش ۴ ماه اخیر" value={toFa(SELLER_MONTHS.reduce((s, m) => s + m.orders, 0))} coral />
        <StatCard icon={TbTrendingUp} label="میانگین سفارش (تومان)" value={compactToman(Math.round(totalSales / SELLER_MONTHS.reduce((s, m) => s + m.orders, 0)))} />
        <StatCard icon={TbWallet} label="کمیسیون پرداختی (تومان)" value={compactToman(Math.round(totalSales * shop.commission / 100))} note={`${toFa(shop.commission)}٪ از فروش`} coral />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <BarChart title="فروش ماهانه (میلیون تومان)" series={SELLER_MONTHS.map((m) => ({ label: m.label, value: Math.round(m.sales / 1e6) }))} />
        <BarChart title="سفارش ماهانه" series={SELLER_MONTHS.map((m) => ({ label: m.label, value: m.orders }))} />
      </div>
      <PanelCard className="mt-4 overflow-hidden">
        <h2 className="px-5 pt-5 pb-1 font-bold text-ink">پرفروش‌ترین کالاهای فروشگاه</h2>
        <ResponsiveTable
          rows={products}
          rowKey={(product) => product.id}
          columns={[
            { key: "name", label: "کالا", render: (p) => <Link to={`/product/${p.id}`} className="font-semibold text-ink hover:text-brand-700">{p.name}</Link> },
            { key: "price", label: "قیمت شما (تومان)", render: (p) => formatPrice(p.offer.price) },
            { key: "stock", label: "موجودی", render: (p) => toFa(p.offer.stock) },
            { key: "sales", label: "فروش کل", render: (p) => toFa(p.salesCount) },
            { key: "rating", label: "امتیاز", render: (p) => toFa(p.rating) },
          ]}
          renderCard={(product) => (
            <div className="flex flex-col gap-2">
              <Link to={`/product/${product.id}`} className="font-semibold text-ink">{product.name}</Link>
              <p className="text-xs text-muted">{formatPrice(product.offer.price)} تومان — {toFa(product.salesCount)} فروش — موجودی {toFa(product.offer.stock)}</p>
            </div>
          )}
        />
      </PanelCard>
    </>
  );
};

// Seller wallet: balance, pending settlement, payout action, movements.
export const SellerWallet = () => {
  const [balance, setBalance] = useState(shop.walletBalance);
  const [transactions, setTransactions] = useState(WALLET_TRANSACTIONS);
  const payout = () => {
    if (balance <= 0) {
      toast.error("موجودی قابل برداشت نیست");
      return;
    }
    setTransactions((prev) => [
      { id: `tx-${Date.now()}`, title: "برداشت به حساب بانکی نمونه", date: new Date().toISOString().slice(0, 10), amount: -balance, kind: "out" },
      ...prev,
    ]);
    setBalance(0);
    toast.success("درخواست برداشت نمایشی ثبت شد؛ پولی جابه‌جا نشد");
  };
  return (
    <>
      <PageHead title="کیف پول فروشگاه" subtitle="تسویه‌ی فروش‌ها پس از کسر کمیسیون بازارگاه (نمونه)" />
      <div className="grid gap-4 lg:grid-cols-3">
        <PanelCard className="bg-gradient-to-l from-brand-700 to-brand-600 p-6 text-white lg:col-span-2">
          <p className="flex items-center gap-2 text-sm text-white/80"><TbWallet aria-hidden="true" className="text-lg" /> موجودی قابل برداشت</p>
          <p className="mt-2 text-3xl font-bold">{formatPrice(balance)} <span className="text-base font-semibold">تومان</span></p>
          <p className="mt-2 text-sm text-white/80">{formatPrice(shop.pendingPayout)} تومان در انتظار تسویه‌ی سفارش‌های در راه</p>
          <button type="button" onClick={payout} className="mt-5 min-h-11 rounded-full bg-white px-6 text-sm font-bold text-brand-700 shadow-soft transition-colors hover:bg-brand-50">
            برداشت نمایشی
          </button>
        </PanelCard>
        <div className="grid gap-4">
          <StatCard icon={TbCoin} label="در انتظار تسویه (تومان)" value={compactToman(shop.pendingPayout)} coral />
          <StatCard icon={TbTrendingUp} label="کمیسیون بازارگاه" value={`${toFa(shop.commission)}٪`} note="تسویه‌ی هفتگی نمونه" />
        </div>
      </div>
      <PanelCard className="mt-4 overflow-hidden">
        <h2 className="px-5 pt-5 pb-1 font-bold text-ink">گردش کیف پول</h2>
        <ResponsiveTable
          rows={transactions}
          rowKey={(tx) => tx.id}
          columns={[
            { key: "title", label: "شرح", render: (tx) => <span className="font-semibold text-ink">{tx.title}</span> },
            { key: "date", label: "تاریخ", render: (tx) => faDate(tx.date) },
            { key: "amount", label: "مبلغ (تومان)", render: (tx) => <span className={`font-bold ${tx.amount >= 0 ? "text-brand-700" : "text-accent-700"}`} dir="ltr">{tx.amount >= 0 ? "+" : "−"}{formatPrice(Math.abs(tx.amount))}</span> },
          ]}
          renderCard={(tx) => (
            <div className="flex items-center justify-between gap-3">
              <span>
                <span className="block text-sm font-semibold text-ink">{tx.title}</span>
                <span className="block text-xs text-muted">{faDate(tx.date)}</span>
              </span>
              <span className={`font-bold ${tx.amount >= 0 ? "text-brand-700" : "text-accent-700"}`}>{formatPrice(Math.abs(tx.amount))}</span>
            </div>
          )}
        />
      </PanelCard>
    </>
  );
};

// Seller onboarding page: benefits, steps and a validated demo form.
export const SellerRegister = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({ shopName: "", owner: "", phone: "", city: "", category: "", sellerType: "", email: "", address: "", description: "", documents: {}, accepted: false });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const set = (key) => (event) =>
    setValues((prev) => ({ ...prev, [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value }));
  const setDocument = (key) => (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!/^(image\/|application\/pdf)/.test(file.type) || file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, [key]: "فقط تصویر یا PDF تا ۵ مگابایت" }));
      event.target.value = "";
      return;
    }
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    // Keep only the file name: the demo never uploads or stores contents.
    setValues((prev) => ({ ...prev, documents: { ...prev.documents, [key]: sanitizePlainText(file.name, 80) } }));
  };
  const submit = (event) => {
    event.preventDefault();
    const found = validateSellerRegistration(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    const doc = (key, title) => ({
      title,
      status: values.documents[key] ? "pending" : "missing",
      note: values.documents[key] ? `فایل «${values.documents[key]}» ارسال شد` : "آپلود نشده — از متقاضی خواسته شود",
    });
    saveSellerApplication({
      id: `seller-app-${Date.now()}`,
      requestId: `REQ-${Date.now().toString().slice(-6)}`,
      name: sanitizePlainText(values.shopName),
      owner: sanitizePlainText(values.owner),
      city: sanitizePlainText(values.city),
      focus: sanitizePlainText(values.category),
      sellerType: values.sellerType,
      email: sanitizePlainText(values.email),
      address: sanitizePlainText(values.address, 200),
      description: sanitizePlainText(values.description, 600),
      phoneMasked: maskPhone(normalizeDigits(values.phone)),
      rating: 0, salesCount: 0, commission: 10, walletBalance: 0, pendingPayout: 0,
      joinedAt: new Date().toISOString().slice(0, 10),
      status: "pending",
      documents: values.documents.enamad && values.documents.iban ? "کامل" : "در انتظار بررسی",
      documentsList: [
        doc("nationalCard", "کارت ملی / شناسه‌ی ملی"),
        doc("businessLicense", "جواز کسب"),
        doc("enamad", "نماد اعتماد الکترونیکی (اینماد)"),
        doc("iban", "شبای بانکی"),
      ],
    });
    setDone(true);
    toast.success("درخواست فروشندگی ثبت شد و برای بررسی ادمین ارسال شد");
  };
  const benefits = [
    { icon: TbBuildingStore, title: "فروشگاه خودت در بازارگاه", text: "مثل دیجی‌کالا و باسلام، کالایت کنار فروشنده‌های دیگر دیده می‌شود و خریدار بهترین پیشنهاد را انتخاب می‌کند." },
    { icon: TbWallet, title: "تسویه‌ی شفاف", text: "فروش، کمیسیون و موجودی کیف پول را لحظه‌ای در پنل فروشنده می‌بینی." },
    { icon: TbShieldCheck, title: "بدون هزینه‌ی شروع", text: "ثبت‌نام رایگان است؛ فقط از فروش موفق کمیسیون گرفته می‌شود." },
  ];
  return (
    <div className="min-h-dvh bg-canvas">
      <div className="container py-6 lg:py-10">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Link to="/" aria-label="بازگشت به فروشگاه شاپینو"><Logo /></Link>
          <span className="mr-auto flex flex-wrap gap-2">
            <Link to="/seller" className={btnSoft}>دیدن پنل فروشنده‌ی نمونه</Link>
            <Link to="/" className={btnSoft}>بازگشت به فروشگاه</Link>
          </span>
        </div>
        <div className="grid items-start gap-5 lg:grid-cols-2">
          <section className="rounded-3xl bg-gradient-to-l from-brand-800 via-brand-700 to-brand-600 p-6 text-white shadow-card sm:p-8">
            <Badge tone="coral">فروشنده شوید</Badge>
            <h1 className="mt-4 text-2xl leading-10 font-bold sm:text-3xl sm:leading-12">کالایت را در شاپینو بفروش؛ خریدارها منتظرند</h1>
            <p className="mt-3 leading-8 text-white/85">
              شاپینو یک بازارگاه چندفروشنده است: هر فروشنده قیمت و موجودی خودش را دارد، خریدار در یک سبد از چند فروشگاه خرید می‌کند و ادمین روی کیفیت و تایید فروشنده‌ها نظارت دارد.
            </p>
            <ul className="mt-6 flex flex-col gap-4">
              {benefits.map((benefit) => (
                <li key={benefit.title} className="flex gap-3.5 rounded-3xl bg-white/10 p-4 backdrop-blur-sm">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl text-brand-700">
                    <benefit.icon aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-bold">{benefit.title}</span>
                    <span className="mt-1 block text-sm leading-7 text-white/80">{benefit.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <ol className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
              {["۱. ثبت درخواست", "۲. بررسی مدارک توسط ادمین", "۳. افزودن کالا", "۴. شروع فروش"].map((step) => (
                <li key={step} className="rounded-full bg-white/15 px-3.5 py-2">{step}</li>
              ))}
            </ol>
          </section>

          <PanelCard className="p-6 sm:p-8">
            {done ? (
              <div className="py-8 text-center">
                <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-50 text-3xl text-brand-700">
                  <TbCircleCheck aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-xl font-bold text-ink">درخواست «{sanitizePlainText(values.shopName)}» ثبت شد</h2>
                <p className="mx-auto mt-2 max-w-md leading-8 text-muted">
                  درخواستت همین حالا در بخش «فروشندگان» پنل ادمین با مشخصات و مدارک ارسالی قابل بررسی است؛ ادمین آن را باز می‌کند و تایید یا رد می‌کند.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  <button type="button" onClick={() => navigate("/seller")} className={btnPrimary}>دیدن پنل فروشنده</button>
                  <button type="button" onClick={() => navigate("/admin/sellers")} className={btnSoft}>دیدن تایید ادمین</button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-ink">فرم درخواست فروشندگی</h2>
                <p className="mt-1.5 text-sm leading-7 text-muted">فرم نمایشی است؛ اطلاعات واقعی وارد نکنید و چیزی ارسال نمی‌شود.</p>
                <form onSubmit={submit} noValidate className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="نام فروشگاه" error={errors.shopName}>
                    <input className={inputCls} value={values.shopName} onChange={set("shopName")} placeholder="مثلاً کتاب‌لند" autoComplete="off" />
                  </Field>
                  <Field label="نام صاحب فروشگاه" error={errors.owner}>
                    <input className={inputCls} value={values.owner} onChange={set("owner")} placeholder="نام و نام خانوادگی نمونه" autoComplete="off" />
                  </Field>
                  <Field label="شماره موبایل" error={errors.phone}>
                    <input className={inputCls} inputMode="tel" dir="ltr" value={values.phone} onChange={set("phone")} placeholder="09123456789" autoComplete="off" />
                  </Field>
                  <Field label="شهر" error={errors.city}>
                    <input className={inputCls} value={values.city} onChange={set("city")} placeholder="تهران" autoComplete="off" />
                  </Field>
                  <Field label="دسته‌ی اصلی فروش" error={errors.category} className="sm:col-span-2">
                    <select className={inputCls} value={values.category} onChange={set("category")}>
                      <option value="">انتخاب کنید…</option>
                      {SAMPLE_CATEGORIES.map((category) => (
                        <option key={category.id} value={category.title}>{category.title}</option>
                      ))}
                      <option value="سایر">سایر</option>
                    </select>
                  </Field>
                  <Field label="نوع فروشنده" error={errors.sellerType}>
                    <select className={inputCls} value={values.sellerType} onChange={set("sellerType")}>
                      <option value="">انتخاب کنید…</option>
                      <option>شخص حقیقی</option>
                      <option>شخص حقوقی</option>
                    </select>
                  </Field>
                  <Field label="ایمیل" error={errors.email}>
                    <input className={inputCls} type="email" dir="ltr" value={values.email} onChange={set("email")} placeholder="shop@example.ir" autoComplete="off" />
                  </Field>
                  <Field label="نشانی کامل فروشگاه" error={errors.address} className="sm:col-span-2">
                    <input className={inputCls} value={values.address} onChange={set("address")} placeholder="شهر، خیابان، پلاک و واحد" autoComplete="off" />
                  </Field>
                  <Field label="درباره‌ی فروشگاه شما" error={errors.description} className="sm:col-span-2">
                    <textarea className={inputCls} rows={3} value={values.description} onChange={set("description")} placeholder="چه کالاهایی می‌فروشید، سابقه و شرایط ارسال‌تان چیست؟ این متن را ادمین هنگام بررسی می‌خواند." />
                  </Field>
                  <fieldset className="grid gap-4 rounded-3xl border border-line p-4 sm:col-span-2 sm:grid-cols-2">
                    <legend className="px-2 text-sm font-extrabold text-ink">مدارک فروشندگی (تصویر یا PDF، حداکثر ۵ مگابایت)</legend>
                    {[
                      ["nationalCard", "کارت ملی / شناسه‌ی ملی *"],
                      ["businessLicense", "جواز کسب *"],
                      ["enamad", "نماد اعتماد (اینماد)"],
                      ["iban", "شبای بانکی"],
                    ].map(([key, label]) => (
                      <Field key={key} label={label} error={errors[key]}>
                        <input className={inputCls} type="file" accept="image/*,application/pdf" onChange={setDocument(key)} />
                        {values.documents[key] ? <span className="mt-1 block text-xs font-semibold text-brand-700">ارسال شد: {values.documents[key]}</span> : null}
                      </Field>
                    ))}
                    <p className="text-xs leading-6 text-muted sm:col-span-2">در این نسخه‌ی نمایشی فایل‌ها جایی آپلود نمی‌شوند و فقط نام‌شان در پرونده‌ی بررسی ادمین ثبت می‌شود؛ اطلاعات واقعی وارد نکنید.</p>
                  </fieldset>
                  <label className="flex items-start gap-2.5 text-sm text-ink-soft sm:col-span-2">
                    <input type="checkbox" checked={values.accepted} onChange={set("accepted")} className="mt-1 size-4 shrink-0 accent-teal-700" />
                    <span>قوانین فروشندگان شاپینو (کیفیت کالا، ارسال به‌موقع و کمیسیون بازارگاه) را می‌پذیرم.</span>
                  </label>
                  {errors.accepted ? <p role="alert" className="text-xs font-semibold text-accent-700 sm:col-span-2">{errors.accepted}</p> : null}
                  <button type="submit" className={`${btnCoral} sm:col-span-2`}>ثبت درخواست فروشندگی</button>
                </form>
              </>
            )}
          </PanelCard>
        </div>
      </div>
    </div>
  );
};
