import { useMemo, useState } from "react";
import {
  TbChevronDown,
  TbChevronLeft,
  TbFolder,
  TbPencil,
  TbPlus,
  TbRefresh,
  TbSearch,
  TbTrash,
} from "react-icons/tb";
import useAdminCategories from "@/lib/Hooks/useAdminCategories";
import useCategoryForm from "@/lib/Hooks/useCategoryForm";
import { filterCategoryTree } from "@/lib/categoryForm";
import { flattenCategories } from "@/lib/categoryTree";
import { toFa } from "@/lib/format";
import ProductImage from "@/Components/Common/ProductImage";
import CategoryFormModal from "@/Components/Templates/Admin/CategoryFormModal";
import ConfirmDialog from "@/Components/Templates/Admin/ConfirmDialog";
import {
  AdminCard,
  AdminEmpty,
  AdminError,
  AdminPageHeader,
  AdminTableSkeleton,
} from "@/Components/Templates/Admin/States";
import TableToolbar from "@/Components/Templates/Dashboard/common/Table/elements/TableToolbar";

const DEPTH_LABELS = ["دسته اصلی", "زیردسته", "دسته نهایی"];

// One category row; children render nested with collapse support.
const CategoryNode = ({ node, depth, collapsed, onToggle, onAddChild, onEdit, onDelete }) => {
  const children = node.subCategories || [];
  const isCollapsed = collapsed.has(node.id);
  return (
    <li>
      <div
        className="flex items-center gap-3 border-b border-sky-50 px-4 py-3 transition hover:bg-sky-50/60"
        style={{ paddingInlineStart: `${1 + depth * 1.75}rem` }}>
        {children.length > 0 ? (
          <button
            type="button"
            onClick={() => onToggle(node.id)}
            aria-label={isCollapsed ? `باز کردن ${node.title}` : `بستن ${node.title}`}
            aria-expanded={!isCollapsed}
            className="flex size-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-sky-100 hover:text-blue-700">
            {isCollapsed ? <TbChevronLeft className="size-5" /> : <TbChevronDown className="size-5" />}
          </button>
        ) : (
          <span className="size-8 shrink-0" aria-hidden="true" />
        )}
        {node.icon ? (
          <ProductImage src={node.icon} alt={node.title} className="size-10 shrink-0 rounded-xl border border-sky-100 object-cover" />
        ) : (
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-xl text-blue-600">
            <TbFolder />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2 font-bold text-slate-800">
            {node.title}
            <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-blue-700">
              {DEPTH_LABELS[depth]}
            </span>
            {node.filters?.length > 0 && (
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-700">
                {toFa(node.filters.length)} فیلتر
              </span>
            )}
          </p>
          <p className="truncate text-xs text-slate-400">
            <span dir="ltr">{node.slug}</span>
            {children.length > 0 && <> — {toFa(children.length)} زیرمجموعه</>}
            {node.description && <> — {node.description}</>}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {depth < 2 && (
            <button
              type="button"
              onClick={() => onAddChild(node)}
              aria-label={`افزودن زیرمجموعه به ${node.title}`}
              title="افزودن زیرمجموعه"
              className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-sky-50 hover:text-blue-700">
              <TbPlus className="size-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onEdit(node, depth)}
            aria-label={`ویرایش ${node.title}`}
            title="ویرایش دسته"
            className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-sky-50 hover:text-blue-700">
            <TbPencil className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(node, depth)}
            aria-label={`حذف ${node.title}`}
            title="حذف دسته"
            className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600">
            <TbTrash className="size-5" />
          </button>
        </div>
      </div>
      {children.length > 0 && !isCollapsed && (
        <ul>
          {children.map((child) => (
            <CategoryNode
              key={child.id}
              node={child}
              depth={depth + 1}
              collapsed={collapsed}
              onToggle={onToggle}
              onAddChild={onAddChild}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

// Admin categories page: searchable tree, create/edit modal, delete confirm.
const AdminCategoriesPage = () => {
  const admin = useAdminCategories();
  const form = useCategoryForm({ onSaved: admin.reload });
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState(() => new Set());

  const visibleTree = useMemo(
    () => filterCategoryTree(admin.categories, query),
    [admin.categories, query],
  );
  const totalCount = useMemo(() => flattenCategories(admin.categories).length, [admin.categories]);

  const toggle = (id) =>
    setCollapsed((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const deleteNode = admin.deleteTarget?.node;
  const deleteChildren = deleteNode?.subCategories?.length || 0;

  return (
    <>
      <AdminPageHeader
        title="دسته‌بندی‌ها"
        description="درخت دسته‌های فروشگاه در سه سطح؛ محصولات زیر دسته نهایی ثبت می‌شوند"
        action={
          <button
            type="button"
            onClick={() => form.openCreate("")}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-700">
            <TbPlus className="size-5" />
            دسته‌بندی جدید
          </button>
        }
      />
      <AdminCard>
        <TableToolbar>
          <p className="text-sm font-bold text-slate-700">
            همه دسته‌ها <span className="text-slate-400">({toFa(totalCount)})</span>
          </p>
          <div className="flex items-center gap-2">
            <div className="relative">
              <TbSearch className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جست‌وجوی دسته…"
                aria-label="جست‌وجوی دسته"
                className="h-10 w-52 rounded-xl border border-sky-200 pr-9 text-sm focus:border-blue-500 focus:ring-4 focus:ring-sky-400/30"
              />
            </div>
            <button
              type="button"
              onClick={admin.reload}
              className="flex items-center gap-1.5 rounded-lg border border-sky-200 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-sky-50">
              <TbRefresh className="size-4" />
              به‌روزرسانی
            </button>
          </div>
        </TableToolbar>

        {admin.isLoading ? (
          <AdminTableSkeleton />
        ) : admin.error ? (
          <AdminError error={admin.error} onRetry={admin.reload} />
        ) : visibleTree.length === 0 ? (
          <AdminEmpty
            title={query ? "دسته‌ای با این نام یافت نشد" : "هنوز دسته‌ای ثبت نشده است"}
            description={
              query
                ? "عبارت دیگری را جست‌وجو کنید."
                : "اولین دسته اصلی فروشگاه را از دکمه «دسته‌بندی جدید» بسازید."
            }
          />
        ) : (
          <ul aria-label="درخت دسته‌بندی‌ها">
            {visibleTree.map((node) => (
              <CategoryNode
                key={node.id}
                node={node}
                depth={0}
                collapsed={collapsed}
                onToggle={toggle}
                onAddChild={(parent) => form.openCreate(parent.id)}
                onEdit={form.openEdit}
                onDelete={(target, depth) => admin.setDeleteTarget({ node: target, depth })}
              />
            ))}
          </ul>
        )}
      </AdminCard>

      <CategoryFormModal form={form} tree={admin.categories} />
      <ConfirmDialog
        isOpen={Boolean(admin.deleteTarget)}
        title="حذف دسته‌بندی"
        description={`دسته «${deleteNode?.title || ""}» حذف می‌شود${
          deleteChildren ? ` و ${toFa(deleteChildren)} زیرمجموعه دارد که ممکن است همراه آن حذف شوند` : ""
        }. این کار قابل بازگشت نیست. ادامه می‌دهید؟`}
        confirmLabel="حذف دسته"
        isLoading={admin.isDeleting}
        onConfirm={admin.confirmDelete}
        onClose={() => admin.setDeleteTarget(null)}
      />
    </>
  );
};

export default AdminCategoriesPage;
