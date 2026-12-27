import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { TbEye, TbPencil, TbPlus, TbRefresh, TbStarFilled, TbTrash } from "react-icons/tb";
import useProducts from "@/lib/Hooks/useProducts";
import { deleteProduct } from "@/services/admin.service";
import { discountedPrice, formatPrice, toFa } from "@/lib/format";
import ProductImage from "@/Components/Common/ProductImage";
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

// Format an ISO date in Persian calendar digits.
const formatDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("fa-IR");
};

// Admin products table: API list, operations, confirm-delete, pagination.
const AdminProductsPage = () => {
  const [page, setPage] = useState(1);
  const { products, pagination, isLoading, error, reload } = useProducts({ page, limit: PAGE_LIMIT });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const totalPages = Number(pagination?.totalPages) || 1;
  const totalProducts = Number(pagination?.totalProducts ?? products.length) || 0;

  // Delete after confirmation; step back a page when it becomes empty.
  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    const toastId = toast.loading("در حال حذف محصول…");
    try {
      await deleteProduct(deleteTarget.id);
      toast.success("محصول حذف شد", { id: toastId });
      setDeleteTarget(null);
      if (products.length === 1 && page > 1) setPage(page - 1);
      else await reload();
    } catch (err) {
      toast.error(err?.message || "حذف محصول انجام نشد", { id: toastId });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <AdminPageHeader
        title="محصولات"
        description="مدیریت محصولات فروشگاه، قیمت و موجودی فروشندگان"
        action={
          <Link
            to="/admin/products/new"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-700">
            <TbPlus className="size-5" />
            محصول جدید
          </Link>
        }
      />
      <AdminCard>
        <TableToolbar>
          <p className="text-sm font-bold text-slate-700">
            همه محصولات <span className="text-slate-400">({toFa(totalProducts)})</span>
          </p>
          <button
            type="button"
            onClick={reload}
            className="flex items-center gap-1.5 rounded-lg border border-sky-200 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-sky-50">
            <TbRefresh className="size-4" />
            به‌روزرسانی
          </button>
        </TableToolbar>

        {isLoading ? (
          <AdminTableSkeleton />
        ) : error ? (
          <AdminError error={error} onRetry={reload} />
        ) : products.length === 0 ? (
          <AdminEmpty
            title="هنوز محصولی ثبت نشده است"
            description="اولین محصول فروشگاه را از دکمه «محصول جدید» اضافه کنید."
          />
        ) : (
          <>
            <Table label="جدول محصولات">
              <TableHead>
                <TableRow>
                  <TableCell head>محصول</TableCell>
                  <TableCell head>قیمت (تومان)</TableCell>
                  <TableCell head>موجودی</TableCell>
                  <TableCell head>فروشندگان</TableCell>
                  <TableCell head>امتیاز</TableCell>
                  <TableCell head>تاریخ ثبت</TableCell>
                  <TableCell head>عملیات</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="flex min-w-52 items-center gap-3">
                        <ProductImage
                          src={product.image}
                          alt={product.name}
                          className="size-12 shrink-0 rounded-xl border border-sky-100 object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-bold text-slate-800">{product.name}</p>
                          <p className="truncate text-xs text-slate-400" dir="ltr">
                            {product.slug || "—"}
                          </p>
                        </div>
                        {product.discount > 0 && (
                          <span className="shrink-0 rounded-full bg-red-50 px-2 py-0.5 text-xs font-bold text-red-600">
                            {toFa(product.discount)}٪ تخفیف
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {product.price > 0 ? (
                        <span className="font-bold text-slate-800">
                          {formatPrice(discountedPrice(product.price, product.discount))}
                        </span>
                      ) : (
                        <span className="text-slate-400">بدون قیمت</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span
                        className={
                          product.stock > 0
                            ? "rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700"
                            : "rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600"
                        }>
                        {product.stock > 0 ? `${toFa(product.stock)} عدد` : "ناموجود"}
                      </span>
                    </TableCell>
                    <TableCell>{toFa(product.sellers.length)} فروشنده</TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1">
                        <TbStarFilled className="text-amber-400" />
                        {toFa(product.rating.toFixed(1))}
                      </span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-slate-500">{formatDate(product.createdAt)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Link
                          to={`/product/${product.id}`}
                          aria-label={`مشاهده ${product.name}`}
                          title="مشاهده در فروشگاه"
                          className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-sky-50 hover:text-blue-700">
                          <TbEye className="size-5" />
                        </Link>
                        <Link
                          to={`/admin/products/${product.id}/edit`}
                          aria-label={`ویرایش ${product.name}`}
                          title="ویرایش محصول"
                          className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-sky-50 hover:text-blue-700">
                          <TbPencil className="size-5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(product)}
                          aria-label={`حذف ${product.name}`}
                          title="حذف محصول"
                          className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600">
                          <TbTrash className="size-5" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <TableFooter>
              <Pagination
                page={page}
                totalPages={totalPages}
                totalItems={totalProducts}
                itemLabel="محصول"
                onPageChange={setPage}
              />
            </TableFooter>
          </>
        )}
      </AdminCard>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="حذف محصول"
        description={`محصول «${deleteTarget?.name || ""}» برای همیشه حذف می‌شود و قابل بازگشت نیست. ادامه می‌دهید؟`}
        confirmLabel="حذف محصول"
        isLoading={isDeleting}
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </>
  );
};

export default AdminProductsPage;
