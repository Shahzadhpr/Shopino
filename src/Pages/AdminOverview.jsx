import { TbBuildingStore, TbPackage, TbTruckDelivery, TbTrophy, TbUsers } from "react-icons/tb";
import useAdminStatistics from "@/lib/Hooks/useAdminStatistics";
import { formatPrice, toFa } from "@/lib/format";
import { AdminCard, AdminEmpty, AdminError, AdminPageHeader } from "@/Components/Templates/Admin/States";

// One headline statistic card.
const StatCard = ({ icon, label, value }) => (
  <AdminCard className="flex items-center gap-4 p-5">
    <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-3xl text-blue-600">
      {icon}
    </span>
    <span>
      <span className="block text-2xl font-black text-slate-800">{toFa(value)}</span>
      <span className="block text-sm text-slate-500">{label}</span>
    </span>
  </AdminCard>
);

// CSS bar chart for a monthly series; values stay readable as text too.
const MonthBars = ({ title, series, formatValue = toFa }) => {
  const max = Math.max(...series.map((point) => point.value), 0);
  return (
    <AdminCard className="p-5">
      <h2 className="mb-4 font-bold text-slate-800">{title}</h2>
      {series.length === 0 ? (
        <AdminEmpty title="داده‌ای ثبت نشده است" description="با ثبت سفارش و کاربر جدید، نمودار ماهانه اینجا نمایش داده می‌شود." />
      ) : (
        <ul className="flex items-end gap-2 overflow-x-auto pb-1" aria-label={title}>
          {series.map((point) => (
            <li key={`${point.year}-${point.month}`} className="flex min-w-14 flex-1 flex-col items-center gap-2">
              <span className="text-xs font-bold text-blue-700">{formatValue(point.value)}</span>
              <span className="flex h-36 w-full items-end rounded-xl bg-sky-50">
                <span
                  className="w-full rounded-xl bg-gradient-to-t from-blue-600 to-sky-400 transition-all"
                  style={{ height: `${max ? Math.max(4, (point.value / max) * 100) : 4}%` }}
                />
              </span>
              <span className="text-xs text-slate-400">
                {toFa(point.month)}/{toFa(point.year)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </AdminCard>
  );
};

// Dashboard overview fed by GET /v1/admin/statistics.
const AdminOverviewPage = () => {
  const { statistics, isLoading, error, reload } = useAdminStatistics();

  return (
    <>
      <AdminPageHeader title="نمای کلی" description="خلاصه وضعیت فروشگاه از آمار زنده سرور" />
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" role="status" aria-label="در حال بارگذاری آمار">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-28 animate-pulse rounded-2xl bg-sky-100" />
          ))}
        </div>
      ) : error ? (
        <AdminCard>
          <AdminError error={error} onRetry={reload} />
        </AdminCard>
      ) : (
        statistics && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard icon={<TbUsers />} label="کاربران" value={statistics.usersCount} />
              <StatCard icon={<TbBuildingStore />} label="فروشندگان" value={statistics.sellersCount} />
              <StatCard icon={<TbPackage />} label="محصولات" value={statistics.productsCount} />
              <StatCard icon={<TbTruckDelivery />} label="سفارش‌های تحویل‌شده" value={statistics.deliveredOrdersCount} />
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <MonthBars
                  title="درآمد ماهانه (تومان)"
                  series={statistics.revenuePerMonth}
                  formatValue={formatPrice}
                />
              </div>
              <AdminCard className="p-5">
                <h2 className="mb-4 flex items-center gap-2 font-bold text-slate-800">
                  <TbTrophy className="text-xl text-amber-500" />
                  پرفروش‌ترین محصولات
                </h2>
                {statistics.topProducts.length === 0 ? (
                  <AdminEmpty title="هنوز فروشی ثبت نشده است" />
                ) : (
                  <ol className="space-y-3">
                    {statistics.topProducts.map((product, index) => (
                      <li key={product.productId || index} className="flex items-center gap-3">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sm font-black text-blue-700">
                          {toFa(index + 1)}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm text-slate-700">{product.productName}</span>
                        <span className="text-xs font-bold text-slate-500">{toFa(product.totalSold)} فروش</span>
                      </li>
                    ))}
                  </ol>
                )}
              </AdminCard>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <MonthBars title="سفارش‌های ماهانه" series={statistics.ordersPerMonth} />
              <MonthBars title="ثبت‌نام‌های ماهانه" series={statistics.registrationsPerMonth} />
            </div>
          </div>
        )
      )}
    </>
  );
};

export default AdminOverviewPage;
