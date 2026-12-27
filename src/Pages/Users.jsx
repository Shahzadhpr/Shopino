import { useState } from "react";
import { TbBan, TbRefresh } from "react-icons/tb";
import { useAuthContext } from "@/Context/useAuthContext";
import useAdminUsers from "@/lib/Hooks/useAdminUsers";
import { toFa } from "@/lib/format";
import ConfirmDialog from "@/Components/Templates/Admin/ConfirmDialog";
import {
  AdminCard,
  AdminEmpty,
  AdminError,
  AdminPageHeader,
  AdminTableSkeleton,
} from "@/Components/Templates/Admin/States";
import Table from "@/Components/Templates/Dashboard/common/Table";
import TableHead from "@/Components/Templates/Dashboard/common/Table/elements/TableHead";
import TableBody from "@/Components/Templates/Dashboard/common/Table/elements/TableBody";
import TableRow from "@/Components/Templates/Dashboard/common/Table/elements/TableRow";
import TableCell from "@/Components/Templates/Dashboard/common/Table/elements/TableCell";
import TableToolbar from "@/Components/Templates/Dashboard/common/Table/elements/TableToolbar";
import TableFooter from "@/Components/Templates/Dashboard/common/Table/elements/TableFooter";
import Pagination from "@/Components/Templates/Dashboard/common/Pagination";

const PAGE_LIMIT = 10;

const ROLE_LABELS = {
  admin: { label: "مدیر", className: "bg-blue-50 text-blue-700" },
  seller: { label: "فروشنده", className: "bg-amber-50 text-amber-700" },
  user: { label: "کاربر", className: "bg-sky-50 text-slate-600" },
};

// Format an ISO date in Persian calendar digits.
const formatDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("fa-IR");
};

// Admin users page: paginated list with ban (the API offers no unban).
const AdminUsersPage = () => {
  const { user: currentUser } = useAuthContext();
  const [page, setPage] = useState(1);
  const admin = useAdminUsers(page, PAGE_LIMIT);

  const totalPages = Number(admin.pagination?.totalPages) || 1;
  const totalUsers =
    Number(admin.pagination?.totalUsers ?? admin.pagination?.total ?? admin.users.length) || 0;
  const currentUserId = currentUser?._id ?? currentUser?.id;

  return (
    <>
      <AdminPageHeader
        title="کاربران"
        description="مدیریت حساب‌های کاربری و فروشندگان؛ مسدودسازی از سمت سرور برگشت‌پذیر نیست"
      />
      <AdminCard>
        <TableToolbar>
          <p className="text-sm font-bold text-slate-700">
            همه کاربران <span className="text-slate-400">({toFa(totalUsers)})</span>
          </p>
          <button
            type="button"
            onClick={admin.reload}
            className="flex items-center gap-1.5 rounded-lg border border-sky-200 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-sky-50">
            <TbRefresh className="size-4" />
            به‌روزرسانی
          </button>
        </TableToolbar>

        {admin.isLoading ? (
          <AdminTableSkeleton />
        ) : admin.error ? (
          <AdminError error={admin.error} onRetry={admin.reload} />
        ) : admin.users.length === 0 ? (
          <AdminEmpty title="هنوز کاربری ثبت نشده است" description="با ثبت‌نام کاربران، فهرست آن‌ها اینجا نمایش داده می‌شود." />
        ) : (
          <>
            <Table label="جدول کاربران">
              <TableHead>
                <TableRow>
                  <TableCell head>کاربر</TableCell>
                  <TableCell head>شماره موبایل</TableCell>
                  <TableCell head>نقش</TableCell>
                  <TableCell head>وضعیت</TableCell>
                  <TableCell head>تاریخ ثبت‌نام</TableCell>
                  <TableCell head>عملیات</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {admin.users.map((user) => {
                  const role = ROLE_LABELS[user.role] || ROLE_LABELS.user;
                  const isSelf = currentUserId && user.id === currentUserId;
                  const banDisabled = user.isBanned || user.role === "admin" || isSelf;
                  return (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex min-w-44 items-center gap-3">
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-black text-blue-700">
                            {user.name.trim().charAt(0) || "ک"}
                          </span>
                          <span className="truncate font-bold text-slate-800">{user.name}</span>
                          {isSelf && (
                            <span className="shrink-0 rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-blue-700">
                              شما
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span dir="ltr" className="text-slate-600">
                          {user.phone || "—"}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${role.className}`}>
                          {role.label}
                        </span>
                      </TableCell>
                      <TableCell>
                        {user.isBanned ? (
                          <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600">
                            مسدود
                          </span>
                        ) : (
                          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                            فعال
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-slate-500">
                        {formatDate(user.createdAt)}
                      </TableCell>
                      <TableCell>
                        <button
                          type="button"
                          disabled={banDisabled}
                          onClick={() => admin.setBanTarget(user)}
                          aria-label={`مسدود کردن ${user.name}`}
                          title={
                            user.isBanned
                              ? "این کاربر مسدود است"
                              : user.role === "admin"
                                ? "مدیر را نمی‌توان مسدود کرد"
                                : isSelf
                                  ? "حساب خودتان را نمی‌توانید مسدود کنید"
                                  : "مسدود کردن کاربر"
                          }
                          className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent">
                          <TbBan className="size-4" />
                          مسدود کردن
                        </button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            <TableFooter>
              <Pagination
                page={page}
                totalPages={totalPages}
                totalItems={totalUsers}
                itemLabel="کاربر"
                onPageChange={setPage}
              />
            </TableFooter>
          </>
        )}
      </AdminCard>

      <ConfirmDialog
        isOpen={Boolean(admin.banTarget)}
        title="مسدود کردن کاربر"
        description={`حساب «${admin.banTarget?.name || ""}» مسدود و طبق مستندات سرور، حساب و پست‌های او حذف می‌شود. برای رفع مسدودیت در API راهی وجود ندارد و این کار برگشت‌پذیر نیست. ادامه می‌دهید؟`}
        confirmLabel="مسدود کردن"
        isLoading={admin.isBanning}
        onConfirm={admin.confirmBan}
        onClose={() => admin.setBanTarget(null)}
      />
    </>
  );
};

export default AdminUsersPage;
