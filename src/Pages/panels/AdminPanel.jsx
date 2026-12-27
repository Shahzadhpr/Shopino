// Admin demo panel: marketplace overview, products, category tree, users,
// sellers with approval, and orders — all on fictional sample data.
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import {
  TbBuildingStore,
  TbCategory,
  TbChevronDown,
  TbCircleCheck,
  TbClipboardList,
  TbCoin,
  TbPackage,
  TbStarFilled,
  TbTrendingUp,
  TbUsers,
  TbX,
} from "react-icons/tb";
import { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS } from "@/data/sampleCatalog";
import { PANEL_MONTHS, PANEL_NOTIFICATIONS, PANEL_ORDERS, PANEL_SELLERS, PANEL_USERS } from "@/data/samplePanels";
import { formatPrice, toFa } from "@/lib/format";
import {
  ORDER_STATUS,
  SELLER_STATUS,
  categoryTitle,
  computeAdminStats,
  filterRows,
  nextOrderStatus,
} from "@/lib/panelData";
import {
  Avatar,
  Badge,
  BarChart,
  DonutChart,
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
} from "@/Components/Templates/Panels/ui";
import { BLOG_CATEGORIES } from "@/Components/Templates/Blog/data";
import { deleteArticle, loadArticles, newArticleId, saveArticle } from "@/services/articleStore";
import { loadSellerApplications } from "@/services/sellerApplicationStore";
import { OrderItems, OrderStatusBadge, faDate } from "@/Components/Templates/Panels/OrderBits";

// Seller display name lookup for order rows.
const sellerName = (id) => PANEL_SELLERS.find((seller) => seller.id === id)?.name ?? "فروشنده نمونه";
// Buyer display name lookup for order rows.
const buyerName = (id) => PANEL_USERS.find((user) => user.id === id)?.name ?? "کاربر نمونه";

// Admin overview: headline stats, sales/orders/users charts, top lists.
export const AdminOverview = () => {
  const stats = computeAdminStats({
    products: SAMPLE_PRODUCTS,
    orders: PANEL_ORDERS,
    users: PANEL_USERS,
    sellers: PANEL_SELLERS,
    months: PANEL_MONTHS,
  });
  const topProducts = [...SAMPLE_PRODUCTS].sort((a, b) => b.salesCount - a.salesCount).slice(0, 5);
  const orderSegments = Object.entries(ORDER_STATUS).map(([id, meta], index) => ({
    label: meta.label,
    value: PANEL_ORDERS.filter((order) => order.status === id).length,
    color: ["#f59e0b", "#0ea5e9", "#8b5cf6", "#0f766e", "#f43f5e", "#94a3b8"][index],
  })).filter((segment) => segment.value > 0);
  return (
    <>
      <PageHead
        title="نمای کلی بازارگاه"
        subtitle="آمار نمونه‌ی فروش، سفارش، کاربر، محصول و فروشنده‌ی شاپینو"
        action={<Link to="/admin/sellers" className={btnCoral}>بررسی {toFa(stats.pendingSellers)} درخواست فروشندگی</Link>}
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard icon={TbCoin} label="فروش ۷ ماه اخیر (تومان)" value={compactToman(stats.sales)} note="رشد ۱۷٪ نسبت به ماه قبل" />
        <StatCard icon={TbClipboardList} label="سفارش ثبت‌شده" value={toFa(stats.orders)} note={`${toFa(stats.openOrders)} سفارش باز`} coral />
        <StatCard icon={TbUsers} label="کاربر ثبت‌نام‌کرده" value={toFa(stats.users)} note="نمونه‌ی نمایشی" />
        <StatCard icon={TbPackage} label="محصول فعال" value={toFa(stats.products)} note={`${toFa(stats.lowStock)} کالا کم‌موجود`} />
        <StatCard icon={TbBuildingStore} label="فروشنده‌ی فعال" value={toFa(stats.sellers)} note={`${toFa(stats.pendingSellers)} در انتظار تایید`} coral />
        <StatCard icon={TbTrendingUp} label="میانگین ارزش سفارش (تومان)" value={compactToman(Math.round(stats.sales / stats.orders))} />
        <StatCard icon={TbCategory} label="دسته‌ی اصلی" value={toFa(SAMPLE_CATEGORIES.length)} note="درخت ۳ سطحی کامل" />
        <StatCard icon={TbStarFilled} label="میانگین امتیاز کالاها" value={toFa((SAMPLE_PRODUCTS.reduce((s, p) => s + p.rating, 0) / SAMPLE_PRODUCTS.length).toFixed(1))} note="از ۵ ستاره" coral />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <BarChart title="فروش ماهانه (میلیارد تومان)" series={PANEL_MONTHS.map((m) => ({ label: m.label, value: Math.round(m.sales / 1e8) / 10 }))} />
        <BarChart title="سفارش‌های ماهانه" series={PANEL_MONTHS.map((m) => ({ label: m.label, value: m.orders }))} />
        <BarChart title="کاربران جدید ماهانه" series={PANEL_MONTHS.map((m) => ({ label: m.label, value: m.users }))} />
        <DonutChart title="وضعیت سفارش‌های نمونه" segments={orderSegments} />
      </div>

      <div className="mt-4 grid min-w-0 gap-4 xl:grid-cols-2">
        <PanelCard className="min-w-0 p-4 sm:p-5">
          <h2 className="mb-4 font-bold text-ink">پرفروش‌ترین کالاها</h2>
          <ul className="flex flex-col gap-3">
            {topProducts.map((product, index) => (
              <li key={product.id} className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${index === 0 ? "bg-accent-500 text-white" : "bg-brand-50 text-brand-700"}`}>{toFa(index + 1)}</span>
                <img src={`${import.meta.env.BASE_URL}assets/products/${product.id}.svg`} alt="" width="44" height="44" loading="lazy" className="size-11 shrink-0 rounded-2xl border border-line object-cover" />
                <Link to={`/product/${product.id}`} className="min-w-0 flex-1 truncate text-sm font-semibold text-ink hover:text-brand-700">{product.name}</Link>
                <span className="shrink-0 text-xs whitespace-nowrap text-muted">{toFa(product.salesCount)} فروش</span>
              </li>
            ))}
          </ul>
        </PanelCard>
        <PanelCard className="min-w-0 p-4 sm:p-5">
          <h2 className="mb-4 font-bold text-ink">نیازمند توجه</h2>
          <ul className="flex flex-col gap-3">
            {PANEL_NOTIFICATIONS.admin.map((note) => (
              <li key={note} className="flex min-w-0 items-start gap-2.5 rounded-2xl bg-accent-50/70 px-3.5 py-3 text-sm break-words text-ink-soft sm:px-4">
                <TbCircleCheck aria-hidden="true" className="mt-0.5 shrink-0 text-lg text-accent-600" />
                {note}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/admin/orders" className={btnSoft}>سفارش‌ها</Link>
            <Link to="/admin/products" className={btnSoft}>محصولات</Link>
            <Link to="/admin/users" className={btnSoft}>کاربران</Link>
          </div>
        </PanelCard>
      </div>
    </>
  );
};

// Admin products table with search, stock filter and local activate/delete.
export const AdminProducts = () => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [removed, setRemoved] = useState([]);
  const [inactive, setInactive] = useState([]);
  const rows = useMemo(() => {
    const base = SAMPLE_PRODUCTS.filter((product) => !removed.includes(product.id)).map((product) => ({
      ...product,
      stock: product.sellers.reduce((sum, offer) => sum + offer.stock, 0),
      minPrice: Math.min(...product.sellers.map((offer) => offer.price)),
      active: !inactive.includes(product.id),
    }));
    const byFilter = base.filter((product) =>
      filter === "all" ? true : filter === "low" ? product.stock <= 10 : filter === "out" ? product.stock === 0 : product.amazing,
    );
    return filterRows(byFilter, query, ["name", "brand"]);
  }, [query, filter, removed, inactive]);

  const toggleActive = (product) => {
    setInactive((prev) => (prev.includes(product.id) ? prev.filter((id) => id !== product.id) : [...prev, product.id]));
    toast.success(product.active ? "کالا در نسخه‌ی نمایشی غیرفعال شد" : "کالا دوباره فعال شد");
  };
  const remove = (product) => {
    setRemoved((prev) => [...prev, product.id]);
    toast.success("کالا از فهرست نمایشی حذف شد");
  };
  const actions = (product) => (
    <span className="flex flex-wrap gap-1.5">
      <Link to={`/product/${product.id}`} className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">مشاهده</Link>
      <button type="button" onClick={() => toggleActive(product)} className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
        {product.active ? "غیرفعال" : "فعال‌سازی"}
      </button>
      <button type="button" onClick={() => remove(product)} className="rounded-full bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700">حذف</button>
    </span>
  );
  const title = (product) => (
    <span className="flex items-center gap-3">
      <img src={`${import.meta.env.BASE_URL}assets/products/${product.id}.svg`} alt="" width="48" height="48" loading="lazy" className="size-12 shrink-0 rounded-2xl border border-line object-cover" />
      <span className="min-w-0">
        <span className="block max-w-72 truncate font-semibold text-ink">{product.name}</span>
        <span className="block text-xs text-muted">{product.brand} — {categoryTitle(product.categoryId)}</span>
      </span>
    </span>
  );
  return (
    <>
      <PageHead title="محصولات بازارگاه" subtitle={`${toFa(rows.length)} کالا از همه‌ی فروشنده‌ها (داده‌ی نمونه)`} />
      <div className="mb-4 flex flex-col gap-3">
        <SearchBox value={query} onChange={setQuery} placeholder="جست‌وجوی نام یا برند کالا…" />
        <FilterPills
          label="فیلتر موجودی"
          value={filter}
          onChange={setFilter}
          options={[
            { id: "all", label: "همه" },
            { id: "amazing", label: "شگفت‌انگیز" },
            { id: "low", label: "کم‌موجود" },
            { id: "out", label: "ناموجود" },
          ]}
        />
      </div>
      <PanelCard className="overflow-hidden">
        <ResponsiveTable
          rows={rows}
          rowKey={(product) => product.id}
          columns={[
            { key: "name", label: "کالا", render: title },
            { key: "price", label: "کمترین قیمت (تومان)", render: (p) => formatPrice(p.minPrice) },
            { key: "stock", label: "موجودی کل", render: (p) => <Badge tone={p.stock === 0 ? "rose" : p.stock <= 10 ? "amber" : "teal"}>{toFa(p.stock)}</Badge> },
            { key: "sellers", label: "فروشنده", render: (p) => toFa(p.sellers.length) },
            { key: "sales", label: "فروش", render: (p) => toFa(p.salesCount) },
            { key: "status", label: "وضعیت", render: (p) => <Badge tone={p.active ? "teal" : "slate"}>{p.active ? "فعال" : "غیرفعال"}</Badge> },
            { key: "actions", label: "عملیات", render: actions },
          ]}
          renderCard={(product) => (
            <div className="flex flex-col gap-3">
              {title(product)}
              <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
                <span>{formatPrice(product.minPrice)} تومان</span>
                <Badge tone={product.stock === 0 ? "rose" : "teal"}>موجودی {toFa(product.stock)}</Badge>
                <Badge tone={product.active ? "teal" : "slate"}>{product.active ? "فعال" : "غیرفعال"}</Badge>
              </p>
              {actions(product)}
            </div>
          )}
        />
      </PanelCard>
    </>
  );
};

// Admin category tree: searchable, collapsible 3-level tree with counts.
export const AdminCategories = () => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(() => new Set([SAMPLE_CATEGORIES[0].id]));
  const [extra, setExtra] = useState([]);
  const countFor = (categoryId) => SAMPLE_PRODUCTS.filter((p) => p.categoryId === categoryId).length;
  const roots = [...SAMPLE_CATEGORIES, ...extra].filter(
    (category) => !query.trim() || category.title.includes(query.trim()),
  );
  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const addRoot = () => {
    const title = query.trim();
    if (title.length < 2) {
      toast.error("نام دسته‌ی جدید را در جست‌وجو بنویسید");
      return;
    }
    setExtra((prev) => [...prev, { id: `cat-demo-${prev.length + 1}`, title, subCategories: [] }]);
    setQuery("");
    toast.success("دسته‌ی نمونه اضافه شد (فقط در همین مرورگر)");
  };
  return (
    <>
      <PageHead
        title="دسته‌بندی‌ها"
        subtitle="درخت سه‌سطحی دسته‌ها؛ هر برگ کالای نمونه دارد"
        action={<button type="button" onClick={addRoot} className={btnPrimary}>افزودن دسته‌ی اصلی</button>}
      />
      <div className="mb-4">
        <SearchBox value={query} onChange={setQuery} placeholder="جست‌وجو یا نام دسته‌ی جدید…" />
      </div>
      <div className="flex flex-col gap-3">
        {roots.map((category) => {
          const isOpen = open.has(category.id) || Boolean(query.trim());
          return (
            <PanelCard key={category.id} className="overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(category.id)}
                className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-right transition-colors hover:bg-brand-50/60 sm:px-5"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-xl text-brand-700">
                  <TbCategory aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold text-ink">{category.title}</span>
                  <span className="block text-xs text-muted">{toFa(category.subCategories.length)} زیر‌دسته — {toFa(countFor(category.id))} کالا</span>
                </span>
                <TbChevronDown aria-hidden="true" className={`shrink-0 text-xl text-muted transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen ? (
                <div className="grid gap-3 border-t border-line p-4 sm:grid-cols-2 xl:grid-cols-3">
                  {category.subCategories.length === 0 ? (
                    <p className="text-sm text-muted">زیر‌دسته‌ای ندارد؛ در نسخه‌ی واقعی از همین‌جا اضافه می‌شود.</p>
                  ) : (
                    category.subCategories.map((sub) => (
                      <div key={sub.id} className="rounded-2xl bg-canvas/70 p-3.5">
                        <p className="mb-2 text-sm font-bold text-ink">{sub.title}</p>
                        <p className="flex flex-wrap gap-1.5">
                          {sub.subCategories.map((leaf) => (
                            <Link
                              key={leaf.id}
                              to={`/products?category=${leaf.id}`}
                              className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
                            >
                              {leaf.title}
                            </Link>
                          ))}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              ) : null}
            </PanelCard>
          );
        })}
        {roots.length === 0 ? (
          <PanelCard><p className="px-4 py-10 text-center text-sm text-muted">دسته‌ای با این نام نیست؛ با دکمه‌ی «افزودن» همین نام را بسازید.</p></PanelCard>
        ) : null}
      </div>
    </>
  );
};

// Document review states inside a seller application file.
const DOC_STATUS = {
  approved: { label: "تایید شده", tone: "teal" },
  pending: { label: "در انتظار بررسی", tone: "amber" },
  missing: { label: "آپلود نشده", tone: "rose" },
};

// Seller application detail: applicant info, description and documents,
// with approve/reject decided from inside the file — not from the list.
const SellerApplicationModal = ({ seller, onClose, onDecide }) => {
  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  if (!seller) return null;
  const info = [
    ["کد درخواست", seller.requestId],
    ["صاحب فروشگاه", seller.owner],
    ["نوع فروشنده", seller.sellerType],
    ["حوزه‌ی فعالیت", seller.focus],
    ["شهر", seller.city],
    ["موبایل (ماسک‌شده)", seller.phoneMasked],
    ["ایمیل", seller.email],
    ["تاریخ درخواست", faDate(seller.joinedAt)],
    ["کمیسیون پیشنهادی", `${toFa(seller.commission)}٪`],
    ["نشانی", seller.address],
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`پرونده‌ی درخواست فروشندگی ${seller.name}`}
        className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-surface p-5 shadow-2xl sm:rounded-3xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-start gap-3">
          <Avatar name={seller.name} coral={seller.status === "pending"} />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-lg font-extrabold text-ink">{seller.name}</h2>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
              <Badge tone={SELLER_STATUS[seller.status].tone}>{SELLER_STATUS[seller.status].label}</Badge>
              <span dir="ltr">{seller.requestId}</span>
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="بستن پرونده" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-canvas text-xl text-ink-soft transition-colors hover:bg-brand-50 hover:text-brand-700">
            <TbX aria-hidden="true" />
          </button>
        </div>

        <h3 className="mb-3 text-sm font-extrabold text-ink">مشخصات متقاضی</h3>
        <dl className="grid gap-2.5 sm:grid-cols-2">
          {info.map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-canvas/70 px-4 py-3">
              <dt className="text-[11px] font-bold text-muted">{label}</dt>
              <dd className="mt-0.5 text-sm font-semibold break-words text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-6 mb-3 text-sm font-extrabold text-ink">توضیحات متقاضی</h3>
        <p className="rounded-2xl border border-line bg-surface px-4 py-3.5 text-sm leading-7 text-ink-soft">{seller.description}</p>

        <h3 className="mt-6 mb-3 text-sm font-extrabold text-ink">مدارک ارسالی</h3>
        <ul className="flex flex-col gap-2.5">
          {(seller.documentsList ?? []).map((doc) => (
            <li key={doc.title} className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-line px-4 py-3">
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-ink">{doc.title}</span>
                <span className="block text-xs text-muted">{doc.note}</span>
              </span>
              <Badge tone={DOC_STATUS[doc.status].tone}>{DOC_STATUS[doc.status].label}</Badge>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-6 text-muted">داده‌ها نمونه و ماسک‌شده‌اند؛ در نسخه‌ی واقعی فایل هر مدرک همین‌جا باز و بررسی می‌شود.</p>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
          {seller.status === "pending" ? (
            <>
              <button type="button" onClick={() => onDecide(seller, "approved", `فروشگاه «${seller.name}» تایید شد (نمایشی)`)} className={btnPrimary}>تایید فروشنده</button>
              <button type="button" onClick={() => onDecide(seller, "rejected", "درخواست فروشندگی رد شد (نمایشی)")} className="inline-flex min-h-11 items-center rounded-full bg-rose-50 px-5 py-2.5 text-sm font-bold text-rose-700">رد درخواست</button>
            </>
          ) : seller.status === "approved" ? (
            <button type="button" onClick={() => onDecide(seller, "suspended", "فروشگاه تعلیق شد (نمایشی)")} className="inline-flex min-h-11 items-center rounded-full bg-amber-50 px-5 py-2.5 text-sm font-bold text-amber-700">تعلیق فروشگاه</button>
          ) : (
            <button type="button" onClick={() => onDecide(seller, "approved", "فروشگاه دوباره فعال شد (نمایشی)")} className={btnPrimary}>فعال‌سازی دوباره</button>
          )}
          <button type="button" onClick={onClose} className={btnSoft}>بستن</button>
        </div>
      </div>
    </div>
  );
};

// Admin sellers list; clicking a request opens its full application file,
// and approve/reject happens inside that file (local demo state).
export const AdminSellers = () => {
  const [sellers, setSellers] = useState(() => [...loadSellerApplications(), ...PANEL_SELLERS]);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const rows = filterRows(
    sellers.filter((seller) => filter === "all" || seller.status === filter),
    query,
    ["name", "owner", "city", "focus"],
  );
  const selected = sellers.find((seller) => seller.id === selectedId) ?? null;
  const decide = (seller, status, message) => {
    setSellers((prev) => prev.map((entry) => (entry.id === seller.id ? { ...entry, status } : entry)));
    setSelectedId(null);
    toast.success(message);
  };
  const reviewBtn = (seller) => (
    <button
      type="button"
      onClick={() => setSelectedId(seller.id)}
      className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${seller.status === "pending" ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-700"}`}
    >
      {seller.status === "pending" ? "بررسی درخواست" : "مشاهده پرونده"}
    </button>
  );
  const title = (seller) => (
    <button type="button" onClick={() => setSelectedId(seller.id)} className="flex items-center gap-3 text-right" aria-label={`باز کردن پرونده‌ی ${seller.name}`}>
      <Avatar name={seller.name} coral={seller.status === "pending"} />
      <span className="min-w-0">
        <span className="block truncate font-semibold text-ink">{seller.name}</span>
        <span className="block truncate text-xs text-muted">{seller.owner} — {seller.city} — {seller.focus}</span>
      </span>
    </button>
  );
  return (
    <>
      <PageHead title="فروشندگان" subtitle="روی هر درخواست بزنید، پرونده و مدارکش را ببینید، بعد تایید یا رد کنید" />
      <div className="mb-4 flex flex-col gap-3">
        <SearchBox value={query} onChange={setQuery} placeholder="جست‌وجوی فروشگاه، صاحب یا شهر…" />
        <FilterPills
          label="فیلتر وضعیت فروشنده"
          value={filter}
          onChange={setFilter}
          options={[
            { id: "all", label: "همه", count: sellers.length },
            { id: "pending", label: "در انتظار تایید", count: sellers.filter((s) => s.status === "pending").length },
            { id: "approved", label: "فعال", count: sellers.filter((s) => s.status === "approved").length },
            { id: "suspended", label: "تعلیق‌شده", count: sellers.filter((s) => s.status === "suspended").length },
          ]}
        />
      </div>
      <PanelCard className="overflow-hidden">
        <ResponsiveTable
          rows={rows}
          rowKey={(seller) => seller.id}
          columns={[
            { key: "name", label: "فروشگاه", render: title },
            { key: "status", label: "وضعیت", render: (s) => <Badge tone={SELLER_STATUS[s.status].tone}>{SELLER_STATUS[s.status].label}</Badge> },
            { key: "docs", label: "مدارک", render: (s) => s.documents },
            { key: "rating", label: "امتیاز", render: (s) => (s.rating ? toFa(s.rating) : "—") },
            { key: "sales", label: "فروش", render: (s) => toFa(s.salesCount) },
            { key: "commission", label: "کمیسیون", render: (s) => `${toFa(s.commission)}٪` },
            { key: "actions", label: "عملیات", render: reviewBtn },
          ]}
          renderCard={(seller) => (
            <div className="flex flex-col gap-3">
              {title(seller)}
              <p className="flex flex-wrap gap-1.5">
                <Badge tone={SELLER_STATUS[seller.status].tone}>{SELLER_STATUS[seller.status].label}</Badge>
                <Badge tone="slate">مدارک: {seller.documents}</Badge>
                <Badge tone="slate">کمیسیون {toFa(seller.commission)}٪</Badge>
              </p>
              {reviewBtn(seller)}
            </div>
          )}
        />
      </PanelCard>
      <SellerApplicationModal seller={selected} onClose={() => setSelectedId(null)} onDecide={decide} />
    </>
  );
};

// Admin users table with local ban/unban toggle (admin row protected).
export const AdminUsers = () => {
  const [users, setUsers] = useState(PANEL_USERS);
  const [query, setQuery] = useState("");
  const rows = filterRows(users, query, ["name", "city"]);
  const toggleBan = (user) => {
    setUsers((prev) =>
      prev.map((entry) => (entry.id === user.id ? { ...entry, status: entry.status === "banned" ? "active" : "banned" } : entry)),
    );
    toast.success(user.status === "banned" ? "کاربر رفع مسدودیت شد (نمایشی)" : "کاربر مسدود شد (نمایشی)");
  };
  const title = (user) => (
    <span className="flex items-center gap-3">
      <Avatar name={user.name} coral={user.role === "admin"} />
      <span className="min-w-0">
        <span className="block truncate font-semibold text-ink">{user.name}</span>
        <span className="block text-xs text-muted" dir="ltr">{user.phoneMasked}</span>
      </span>
    </span>
  );
  const action = (user) =>
    user.role === "admin" ? (
      <Badge tone="coral">مدیر</Badge>
    ) : (
      <button
        type="button"
        onClick={() => toggleBan(user)}
        className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${user.status === "banned" ? "bg-brand-50 text-brand-700" : "bg-rose-50 text-rose-700"}`}
      >
        {user.status === "banned" ? "رفع مسدودیت" : "مسدود کردن"}
      </button>
    );
  return (
    <>
      <PageHead title="کاربران" subtitle="خریداران نمونه؛ شماره‌ها ماسک‌شده و خیالی‌اند" />
      <div className="mb-4">
        <SearchBox value={query} onChange={setQuery} placeholder="جست‌وجوی نام یا شهر…" />
      </div>
      <PanelCard className="overflow-hidden">
        <ResponsiveTable
          rows={rows}
          rowKey={(user) => user.id}
          columns={[
            { key: "name", label: "کاربر", render: title },
            { key: "city", label: "شهر", render: (u) => u.city },
            { key: "orders", label: "سفارش", render: (u) => toFa(u.ordersCount) },
            { key: "spent", label: "مجموع خرید (تومان)", render: (u) => formatPrice(u.totalSpent) },
            { key: "joined", label: "عضویت", render: (u) => faDate(u.joinedAt) },
            { key: "status", label: "وضعیت", render: (u) => <Badge tone={u.status === "banned" ? "rose" : "teal"}>{u.status === "banned" ? "مسدود" : "فعال"}</Badge> },
            { key: "actions", label: "عملیات", render: action },
          ]}
          renderCard={(user) => (
            <div className="flex flex-col gap-3">
              {title(user)}
              <p className="flex flex-wrap gap-1.5">
                <Badge tone={user.status === "banned" ? "rose" : "teal"}>{user.status === "banned" ? "مسدود" : "فعال"}</Badge>
                <Badge tone="slate">{user.city}</Badge>
                <Badge tone="slate">{toFa(user.ordersCount)} سفارش</Badge>
              </p>
              {action(user)}
            </div>
          )}
        />
      </PanelCard>
    </>
  );
};

// Admin orders with status filter and local fulfilment advance.
export const AdminOrders = () => {
  const [orders, setOrders] = useState(PANEL_ORDERS);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const rows = orders.filter(
    (order) =>
      (filter === "all" || order.status === filter) &&
      (!query.trim() || order.id.toLowerCase().includes(query.trim().toLowerCase()) || buyerName(order.userId).includes(query.trim())),
  );
  const advance = (order) => {
    const next = nextOrderStatus(order.status);
    if (!next) return;
    setOrders((prev) => prev.map((entry) => (entry.id === order.id ? { ...entry, status: next } : entry)));
    toast.success(`سفارش ${order.id} به «${ORDER_STATUS[next].label}» رفت (نمایشی)`);
  };
  const advanceBtn = (order) =>
    nextOrderStatus(order.status) ? (
      <button type="button" onClick={() => advance(order)} className="rounded-full bg-brand-600 px-3.5 py-1.5 text-xs font-bold text-white">
        مرحله‌ی بعد
      </button>
    ) : (
      <span className="text-xs text-muted">—</span>
    );
  return (
    <>
      <PageHead title="سفارش‌های بازارگاه" subtitle="همه‌ی سفارش‌های نمونه از همه‌ی فروشنده‌ها" />
      <div className="mb-4 flex flex-col gap-3">
        <SearchBox value={query} onChange={setQuery} placeholder="جست‌وجوی کد سفارش یا خریدار…" />
        <FilterPills
          label="فیلتر وضعیت سفارش"
          value={filter}
          onChange={setFilter}
          options={[
            { id: "all", label: "همه", count: orders.length },
            ...Object.entries(ORDER_STATUS).map(([id, meta]) => ({
              id,
              label: meta.label,
              count: orders.filter((order) => order.status === id).length,
            })),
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
            { key: "items", label: "اقلام", render: (o) => <OrderItems order={o} sellerNameById={sellerName} /> },
            { key: "total", label: "مبلغ (تومان)", render: (o) => formatPrice(o.total) },
            { key: "status", label: "وضعیت", render: (o) => <OrderStatusBadge status={o.status} /> },
            { key: "actions", label: "عملیات", render: advanceBtn },
          ]}
          renderCard={(order) => (
            <div className="flex flex-col gap-3">
              <p className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-ink" dir="ltr">{order.id}</span>
                <OrderStatusBadge status={order.status} />
                <span className="text-xs text-muted">{buyerName(order.userId)} — {faDate(order.createdAt)}</span>
              </p>
              <OrderItems order={order} sellerNameById={sellerName} />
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

// Admin magazine articles: add/edit/delete + admin-chosen related articles.
// Saved through the article store, so the shop magazine, blog pages and
// related-articles sections all read the same admin-managed content.
const ARTICLE_IMAGES = ["multi-seller", "secure-payment", "airfryer-guide", "product-photo", "order-tracking", "battery-care"];
const emptyArticle = () => ({ id: "", title: "", category: "راهنمای خرید", excerpt: "", image: `${import.meta.env.BASE_URL}assets/blog/multi-seller.svg`, imageAlt: "", author: "تیم شاپینو", date: "", readMinutes: 3, tags: [], content: [""], relatedIds: [] });

export const AdminArticles = () => {
  const [articles, setArticles] = useState(() => loadArticles());
  const [form, setForm] = useState(null);
  const [query, setQuery] = useState("");
  const rows = filterRows(articles, query, ["title", "category"]);
  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const submit = (event) => {
    event.preventDefault();
    const article = {
      ...form,
      id: form.id || newArticleId(form.title, articles),
      imageAlt: form.imageAlt || form.title,
      date: form.date || new Intl.DateTimeFormat("fa-IR").format(new Date()),
      tags: Array.isArray(form.tags) ? form.tags : form.tags.split("،").map((t) => t.trim()).filter(Boolean),
      content: (Array.isArray(form.content) ? form.content : form.content.split("\n")).map((p) => p.trim()).filter(Boolean),
    };
    setArticles(saveArticle(article));
    setForm(null);
    toast.success(form.id ? "مقاله ویرایش و در مجله منتشر شد" : "مقاله جدید به مجله اضافه شد");
  };
  const remove = (article) => {
    if (!window.confirm(`مقاله «${article.title}» حذف شود؟`)) return;
    setArticles(deleteArticle(article.id));
    toast.success("مقاله از مجله حذف شد");
  };
  const field = "w-full rounded-2xl border border-line bg-surface px-4 py-2.5 text-sm text-ink";

  return (
    <>
      <PageHead title="مقاله‌های مجله" subtitle={`${toFa(articles.length)} مقاله — منبع مجله، وبلاگ و مقاله‌های مرتبط`} />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="min-w-56 flex-1"><SearchBox value={query} onChange={setQuery} placeholder="جست‌وجوی عنوان یا دسته مقاله…" /></div>
        <button type="button" className={btnCoral} onClick={() => setForm(emptyArticle())}>+ مقاله جدید</button>
      </div>

      {form ? (
        <PanelCard className="mb-4 p-5">
          <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
            <label className="sm:col-span-2">عنوان مقاله<input required value={form.title} onChange={(e) => set("title", e.target.value)} className={field} /></label>
            <label>دسته‌بندی
              <select value={form.category} onChange={(e) => set("category", e.target.value)} className={field}>
                {BLOG_CATEGORIES.filter((c) => c !== "همه").map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label>تصویر مقاله
              <select value={form.image} onChange={(e) => set("image", e.target.value)} className={field}>
                {ARTICLE_IMAGES.map((name) => <option key={name} value={`${import.meta.env.BASE_URL}assets/blog/${name}.svg`}>{name}</option>)}
              </select>
            </label>
            <label className="sm:col-span-2">خلاصه<textarea required rows={2} value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} className={field} /></label>
            <label className="sm:col-span-2">متن مقاله (هر پاراگراف یک خط)
              <textarea required rows={6} value={Array.isArray(form.content) ? form.content.join("\n") : form.content} onChange={(e) => set("content", e.target.value)} className={field} />
            </label>
            <label>برچسب‌ها (با ، جدا کنید)<input value={Array.isArray(form.tags) ? form.tags.join("، ") : form.tags} onChange={(e) => set("tags", e.target.value)} className={field} /></label>
            <label>زمان مطالعه (دقیقه)<input type="number" min="1" max="30" value={form.readMinutes} onChange={(e) => set("readMinutes", Number(e.target.value))} className={field} /></label>
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-xs font-bold text-muted">مقاله‌های مرتبط (در صفحه مقاله نمایش داده می‌شوند)</legend>
              <div className="flex flex-wrap gap-2">
                {articles.filter((a) => a.id !== form.id).map((a) => {
                  const checked = (form.relatedIds ?? []).includes(a.id);
                  return (
                    <label key={a.id} className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold ${checked ? "border-brand-600 bg-brand-50 text-brand-700" : "border-line text-ink-soft"}`}>
                      <input type="checkbox" checked={checked} onChange={() => set("relatedIds", checked ? form.relatedIds.filter((id) => id !== a.id) : [...(form.relatedIds ?? []), a.id])} />
                      {a.title}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <div className="flex gap-2 sm:col-span-2">
              <button type="submit" className={btnPrimary}>{form.id ? "ذخیره ویرایش" : "انتشار مقاله"}</button>
              <button type="button" className={btnSoft} onClick={() => setForm(null)}>انصراف</button>
            </div>
          </form>
        </PanelCard>
      ) : null}

      <PanelCard className="overflow-hidden">
        <ResponsiveTable
          rows={rows}
          rowKey={(a) => a.id}
          columns={[
            { key: "title", label: "مقاله", render: (a) => (
              <span className="flex items-center gap-3">
                <img src={a.image} alt="" width="56" height="40" loading="lazy" className="h-10 w-14 shrink-0 rounded-xl border border-line object-cover" />
                <span className="min-w-0"><span className="block max-w-80 truncate font-semibold text-ink">{a.title}</span>
                <span className="block text-xs text-muted">{a.category} — {a.date}</span></span>
              </span>) },
            { key: "related", label: "مرتبط‌ها", render: (a) => toFa((a.relatedIds ?? []).length) },
            { key: "actions", label: "عملیات", render: (a) => (
              <span className="flex flex-wrap gap-1.5">
                <Link to={`/blog/${a.id}`} className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">مشاهده</Link>
                <button type="button" onClick={() => setForm({ ...a })} className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">ویرایش</button>
                <button type="button" onClick={() => remove(a)} className="rounded-full bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700">حذف</button>
              </span>) },
          ]}
          renderCard={(a) => (
            <div className="flex flex-col gap-2">
              <img src={a.image} alt="" width="400" height="180" loading="lazy" className="h-32 w-full rounded-2xl object-cover" />
              <p className="font-semibold text-ink">{a.title}</p>
              <p className="text-xs text-muted">{a.category} — {a.date} — مرتبط: {toFa((a.relatedIds ?? []).length)}</p>
              <span className="flex flex-wrap gap-1.5">
                <Link to={`/blog/${a.id}`} className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">مشاهده</Link>
                <button type="button" onClick={() => setForm({ ...a })} className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">ویرایش</button>
                <button type="button" onClick={() => remove(a)} className="rounded-full bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700">حذف</button>
              </span>
            </div>
          )}
        />
      </PanelCard>
    </>
  );
};
