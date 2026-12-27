// Buyer account demo: profile, orders, favorites and addresses on
// fictional sample data; edits stay in local state / this browser only.
import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import {
  TbBuildingStore,
  TbCircleCheck,
  TbHeart,
  TbMapPin,
  TbPlus,
  TbReceipt,
  TbShoppingBag,
  TbStarFilled,
  TbTrash,
  TbWallet,
  TbX,
} from "react-icons/tb";
import {
  DEMO_BUYER_ID,
  PANEL_ADDRESSES,
  PANEL_FAVORITE_IDS,
  PANEL_NOTIFICATIONS,
  PANEL_ORDERS,
  PANEL_SELLERS,
  PANEL_USERS,
} from "@/data/samplePanels";
import { formatPrice, toFa } from "@/lib/format";
import { ORDER_STATUS, buyerOrders, productById, sanitizePlainText, validateAddress } from "@/lib/panelData";
import {
  Avatar,
  Badge,
  Field,
  FilterPills,
  PageHead,
  PanelCard,
  ResponsiveTable,
  StatCard,
  btnCoral,
  btnPrimary,
  btnSoft,
  inputCls,
} from "@/Components/Templates/Panels/ui";
import { OrderItems, OrderStatusBadge, faDate } from "@/Components/Templates/Panels/OrderBits";

// The demo buyer presented in the account panel.
const buyer = PANEL_USERS.find((user) => user.id === DEMO_BUYER_ID);
// Seller display name lookup for order rows.
const sellerName = (id) => PANEL_SELLERS.find((seller) => seller.id === id)?.name ?? "فروشنده نمونه";

// Account home: profile summary, wallet, quick stats, recent orders.
export const AccountHome = () => {
  const orders = buyerOrders(DEMO_BUYER_ID, PANEL_ORDERS);
  const [profile, setProfile] = useState({ name: buyer.name, city: buyer.city, email: "sara@example.com" });
  const [editing, setEditing] = useState(false);
  const save = (event) => {
    event.preventDefault();
    const clean = {
      name: sanitizePlainText(profile.name) || buyer.name,
      city: sanitizePlainText(profile.city) || buyer.city,
      email: sanitizePlainText(profile.email),
    };
    if (clean.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
      toast.error("ایمیل نمونه معتبر نیست");
      return;
    }
    setProfile(clean);
    setEditing(false);
    toast.success("پروفایل نمایشی ذخیره شد");
  };
  return (
    <>
      <PageHead title="حساب من" subtitle="خریدار نمونه‌ی شاپینو؛ سفارش، علاقه‌مندی و آدرس‌ها اینجاست" />
      <div className="grid gap-4 xl:grid-cols-3">
        <PanelCard className="p-6">
          <div className="flex items-center gap-3.5">
            <Avatar name={profile.name} />
            <span className="min-w-0">
              <span className="block truncate text-lg font-bold text-ink">{profile.name}</span>
              <span className="block text-sm text-muted" dir="ltr">{buyer.phoneMasked}</span>
              <span className="block text-xs text-muted">عضو از {faDate(buyer.joinedAt)} — {profile.city}</span>
            </span>
          </div>
          {editing ? (
            <form onSubmit={save} noValidate className="mt-5 grid gap-3.5">
              <Field label="نام و نام خانوادگی">
                <input className={inputCls} value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} autoComplete="off" />
              </Field>
              <Field label="شهر">
                <input className={inputCls} value={profile.city} onChange={(e) => setProfile({ ...profile, city: e.target.value })} autoComplete="off" />
              </Field>
              <Field label="ایمیل نمونه">
                <input className={inputCls} dir="ltr" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} autoComplete="off" />
              </Field>
              <div className="flex gap-2">
                <button type="submit" className={btnPrimary}>ذخیره</button>
                <button type="button" onClick={() => setEditing(false)} className={btnSoft}>انصراف</button>
              </div>
            </form>
          ) : (
            <>
              <p className="mt-4 rounded-2xl bg-canvas/80 px-4 py-3 text-sm text-ink-soft" dir="ltr">{profile.email}</p>
              <button type="button" onClick={() => setEditing(true)} className={`${btnSoft} mt-4 w-full`}>ویرایش پروفایل</button>
            </>
          )}
          <Link to="/seller/register" className="mt-3 flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-accent-50 px-4 text-sm font-bold text-accent-700 transition-colors hover:bg-accent-100">
            <TbBuildingStore aria-hidden="true" /> فروشنده شوید
          </Link>
        </PanelCard>
        <div className="grid gap-4 sm:grid-cols-2 xl:col-span-2">
          <StatCard icon={TbWallet} label="موجودی کیف پول (تومان)" value={formatPrice(buyer.walletBalance)} note="قابل استفاده در خرید بعدی" />
          <StatCard icon={TbReceipt} label="سفارش‌های من" value={toFa(orders.length)} note={`${toFa(orders.filter((o) => ["pending", "processing", "shipping"].includes(o.status)).length)} سفارش در راه`} coral />
          <StatCard icon={TbHeart} label="علاقه‌مندی‌ها" value={toFa(PANEL_FAVORITE_IDS.length)} note="کالای ذخیره‌شده" />
          <StatCard icon={TbMapPin} label="آدرس‌های ذخیره‌شده" value={toFa(PANEL_ADDRESSES.length)} note="خانه پیش‌فرض است" coral />
          <PanelCard className="p-5 sm:col-span-2">
            <h2 className="mb-3 font-bold text-ink">اعلان‌ها</h2>
            <ul className="flex flex-col gap-2.5">
              {PANEL_NOTIFICATIONS.buyer.map((note) => (
                <li key={note} className="flex items-start gap-2.5 rounded-2xl bg-brand-50/70 px-4 py-2.5 text-sm text-ink-soft">
                  <TbCircleCheck aria-hidden="true" className="mt-0.5 shrink-0 text-lg text-brand-600" />
                  {note}
                </li>
              ))}
            </ul>
          </PanelCard>
        </div>
      </div>
      <PanelCard className="mt-4 overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 px-5 pt-5 pb-1">
          <h2 className="flex-1 font-bold text-ink">آخرین سفارش‌ها</h2>
          <Link to="/account/orders" className={btnSoft}>همه‌ی سفارش‌ها</Link>
        </div>
        <ResponsiveTable
          rows={orders.slice(0, 3)}
          rowKey={(order) => order.id}
          columns={[
            { key: "id", label: "سفارش", render: (o) => <span className="font-bold text-ink" dir="ltr">{o.id}</span> },
            { key: "items", label: "اقلام", render: (o) => <OrderItems order={o} sellerNameById={sellerName} /> },
            { key: "total", label: "مبلغ (تومان)", render: (o) => formatPrice(o.total) },
            { key: "status", label: "وضعیت", render: (o) => <OrderStatusBadge status={o.status} /> },
          ]}
          renderCard={(order) => (
            <div className="flex flex-col gap-3">
              <p className="flex items-center gap-2"><span className="font-bold text-ink" dir="ltr">{order.id}</span><OrderStatusBadge status={order.status} /></p>
              <OrderItems order={order} sellerNameById={sellerName} />
            </div>
          )}
        />
      </PanelCard>
    </>
  );
};

// Buyer orders with status filter and per-order item detail.
export const AccountOrders = () => {
  const orders = buyerOrders(DEMO_BUYER_ID, PANEL_ORDERS);
  const [filter, setFilter] = useState("all");
  const rows = orders.filter((order) => filter === "all" || order.status === filter);
  return (
    <>
      <PageHead title="سفارش‌های من" subtitle="پیگیری وضعیت سفارش‌های نمونه از فروشنده‌های مختلف" />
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
      <div className="flex flex-col gap-4">
        {rows.map((order) => (
          <PanelCard key={order.id} className="p-5">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="font-bold text-ink" dir="ltr">{order.id}</span>
              <OrderStatusBadge status={order.status} />
              <span className="text-xs text-muted">{faDate(order.createdAt)} — ارسال به {order.city}</span>
              <span className="mr-auto text-sm font-bold text-ink">{formatPrice(order.total)} تومان</span>
            </div>
            <OrderItems order={order} sellerNameById={sellerName} />
            <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
              <Link to="/products" className={btnSoft}><TbShoppingBag aria-hidden="true" /> خرید دوباره</Link>
              <Badge tone="slate">{order.payment === "cod" ? "پرداخت هنگام تحویل" : "پرداخت آنلاین نمونه"}</Badge>
            </div>
          </PanelCard>
        ))}
        {rows.length === 0 ? (
          <PanelCard><p className="px-4 py-12 text-center text-sm text-muted">سفارشی با این وضعیت نداری.</p></PanelCard>
        ) : null}
      </div>
    </>
  );
};

// Buyer favorites grid with local remove.
export const AccountFavorites = () => {
  const [ids, setIds] = useState(PANEL_FAVORITE_IDS);
  const products = ids.map(productById).filter(Boolean);
  const remove = (product) => {
    setIds((prev) => prev.filter((id) => id !== product.id));
    toast.success("از علاقه‌مندی‌های نمایشی حذف شد");
  };
  return (
    <>
      <PageHead title="علاقه‌مندی‌ها" subtitle="کالاهایی که برای خرید بعدی ذخیره کرده‌ای (نمونه)" />
      {products.length === 0 ? (
        <PanelCard><p className="px-4 py-12 text-center text-sm text-muted">علاقه‌مندی‌ای نمانده است؛ از فروشگاه کالا انتخاب کن.</p></PanelCard>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
          {products.map((product) => {
            const minPrice = Math.min(...product.sellers.map((offer) => offer.price));
            return (
              <PanelCard key={product.id} className="overflow-hidden">
                <Link to={`/product/${product.id}`} className="block">
                  <img src={`${import.meta.env.BASE_URL}assets/products/${product.id}.svg`} alt={product.name} width="400" height="300" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </Link>
                <div className="p-4">
                  <Link to={`/product/${product.id}`} className="line-clamp-2 min-h-12 text-sm leading-6 font-semibold text-ink hover:text-brand-700">
                    {product.name}
                  </Link>
                  <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="flex items-center gap-1 font-bold text-amber-600"><TbStarFilled aria-hidden="true" /> {toFa(product.rating)}</span>
                    <span>{toFa(product.sellers.length)} فروشنده</span>
                    {product.discount ? <Badge tone="coral">{toFa(product.discount)}٪ تخفیف</Badge> : null}
                  </p>
                  <p className="mt-2.5 font-bold text-ink">{formatPrice(minPrice)} <span className="text-xs font-semibold text-muted">تومان</span></p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    <Link to={`/product/${product.id}`} className={`${btnPrimary} min-h-10 flex-1 px-3 text-xs`}>مشاهده و خرید</Link>
                    <button type="button" onClick={() => remove(product)} aria-label={`حذف ${product.name} از علاقه‌مندی‌ها`} className="flex size-10 items-center justify-center rounded-full bg-rose-50 text-lg text-rose-700">
                      <TbTrash aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </PanelCard>
            );
          })}
        </div>
      )}
    </>
  );
};

// Buyer addresses with local add / delete / set-default.
export const AccountAddresses = () => {
  const [addresses, setAddresses] = useState(PANEL_ADDRESSES);
  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const openAdd = () => {
    setErrors({});
    setForm({ title: "", city: "", address: "", postalCode: "" });
  };
  const submit = (event) => {
    event.preventDefault();
    const found = validateAddress(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    setAddresses((prev) => [
      ...prev,
      {
        id: `addr-${Date.now()}`,
        title: sanitizePlainText(form.title),
        city: sanitizePlainText(form.city),
        address: sanitizePlainText(form.address, 200),
        postalCode: sanitizePlainText(form.postalCode),
        receiver: buyer.name,
        isDefault: prev.length === 0,
      },
    ]);
    setForm(null);
    toast.success("آدرس نمایشی اضافه شد");
  };
  const setDefault = (id) => {
    setAddresses((prev) => prev.map((entry) => ({ ...entry, isDefault: entry.id === id })));
    toast.success("آدرس پیش‌فرض تغییر کرد (نمایشی)");
  };
  const remove = (id) => {
    setAddresses((prev) => prev.filter((entry) => entry.id !== id));
    toast.success("آدرس نمایشی حذف شد");
  };
  return (
    <>
      <PageHead
        title="آدرس‌های من"
        subtitle="نشانی‌های نمونه‌ی تحویل؛ اطلاعات واقعی وارد نکنید"
        action={<button type="button" onClick={openAdd} className={btnPrimary}><TbPlus aria-hidden="true" /> آدرس جدید</button>}
      />
      {form ? (
        <PanelCard className="mb-4 p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-bold text-ink">افزودن آدرس</h2>
            <button type="button" onClick={() => setForm(null)} aria-label="بستن فرم" className="flex size-10 items-center justify-center rounded-full border border-line text-lg text-ink-soft">
              <TbX aria-hidden="true" />
            </button>
          </div>
          <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
            <Field label="عنوان (خانه، محل کار…)" error={errors.title}>
              <input className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} autoComplete="off" />
            </Field>
            <Field label="شهر" error={errors.city}>
              <input className={inputCls} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} autoComplete="off" />
            </Field>
            <Field label="نشانی کامل" error={errors.address} className="sm:col-span-2">
              <input className={inputCls} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} autoComplete="off" />
            </Field>
            <Field label="کد پستی ۱۰ رقمی" error={errors.postalCode}>
              <input className={inputCls} inputMode="numeric" value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} autoComplete="off" />
            </Field>
            <div className="flex items-end gap-2">
              <button type="submit" className={btnCoral}>ذخیره‌ی آدرس</button>
              <button type="button" onClick={() => setForm(null)} className={btnSoft}>انصراف</button>
            </div>
          </form>
        </PanelCard>
      ) : null}
      <div className="grid gap-4 md:grid-cols-2">
        {addresses.map((entry) => (
          <PanelCard key={entry.id} className="p-5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-xl text-brand-700">
                <TbMapPin aria-hidden="true" />
              </span>
              <h2 className="flex-1 font-bold text-ink">{entry.title}</h2>
              {entry.isDefault ? <Badge tone="teal">پیش‌فرض</Badge> : null}
            </div>
            <p className="mt-3.5 leading-8 text-ink-soft">{entry.city} — {entry.address}</p>
            <p className="mt-1 text-sm text-muted">گیرنده: {entry.receiver} — کد پستی نمونه: {entry.postalCode}</p>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
              {!entry.isDefault ? (
                <button type="button" onClick={() => setDefault(entry.id)} className={btnSoft}>انتخاب به‌عنوان پیش‌فرض</button>
              ) : null}
              <button type="button" onClick={() => remove(entry.id)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-rose-50 px-4 text-sm font-bold text-rose-700">
                <TbTrash aria-hidden="true" /> حذف
              </button>
            </div>
          </PanelCard>
        ))}
        {addresses.length === 0 ? (
          <PanelCard className="md:col-span-2"><p className="px-4 py-12 text-center text-sm text-muted">آدرسی ذخیره نشده است.</p></PanelCard>
        ) : null}
      </div>
    </>
  );
};
