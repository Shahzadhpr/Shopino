import { TbDeviceFloppy, TbLoader2 } from "react-icons/tb";
import { flattenCategories } from "@/lib/categoryTree";
import Modal, { ModalContent } from "@/Components/Templates/Dashboard/common/Modal";
import { ModalFooter } from "@/Components/Templates/Dashboard/common/Modal/ModalFooter";
import FiltersEditor from "./FiltersEditor";
import FormField, { inputClass } from "./FormField";

// Create/edit category dialog; parent select decides root vs sub endpoint.
const CategoryFormModal = ({ form, tree = [] }) => {
  const { values, errors, editing } = form;
  // Parents may be roots or subs (products live under the third level).
  const parentOptions = flattenCategories(tree).filter((node) => node.depth < 2);

  const handleSubmit = (event) => {
    event.preventDefault();
    form.submit();
  };

  return (
    <Modal
      isOpen={form.isOpen}
      onClose={form.isSubmitting ? undefined : form.close}
      title={editing ? "ویرایش دسته‌بندی" : "دسته‌بندی جدید"}
      className="max-w-2xl">
      <form onSubmit={handleSubmit} noValidate>
        <ModalContent>
          <div className="space-y-4">
            {!editing && (
              <FormField label="دسته والد" htmlFor="category-parent" hint="بدون والد یعنی دسته اصلی؛ با والد یعنی زیردسته">
                <select
                  id="category-parent"
                  className={inputClass}
                  value={values.parentId}
                  onChange={(event) => form.setField("parentId", event.target.value)}>
                  <option value="">دسته اصلی (بدون والد)</option>
                  {parentOptions.map((node) => (
                    <option key={node.id} value={node.id}>
                      {node.path.join(" / ")}
                    </option>
                  ))}
                </select>
              </FormField>
            )}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField label="عنوان دسته *" error={errors.title} htmlFor="category-title">
                <input
                  id="category-title"
                  className={inputClass}
                  value={values.title}
                  maxLength={80}
                  placeholder="مثلاً موبایل"
                  onChange={(event) => form.setField("title", event.target.value)}
                />
              </FormField>
              <FormField label="اسلاگ *" error={errors.slug} htmlFor="category-slug">
                <input
                  id="category-slug"
                  className={`${inputClass} text-left`}
                  dir="ltr"
                  value={values.slug}
                  maxLength={80}
                  placeholder="mobile"
                  onChange={(event) => form.setField("slug", event.target.value)}
                />
              </FormField>
            </div>
            <FormField label="توضیحات" error={errors.description} htmlFor="category-description">
              <textarea
                id="category-description"
                className="min-h-20 w-full rounded-xl border border-sky-200 px-3 py-2 text-sm leading-7 focus:border-blue-500 focus:ring-4 focus:ring-sky-400/30"
                value={values.description}
                maxLength={1000}
                onChange={(event) => form.setField("description", event.target.value)}
              />
            </FormField>
            {form.isRoot && (
              <FormField label="آیکون دسته (اختیاری)" error={errors.icon} htmlFor="category-icon" hint="JPG، PNG یا WebP — حداکثر ۵ مگابایت">
                <input
                  id="category-icon"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="w-full rounded-xl border border-sky-200 px-3 py-2.5 text-sm file:ml-3 file:rounded-lg file:border-0 file:bg-sky-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-blue-700"
                  onChange={(event) => form.pickIcon(event.target.files?.[0] || null)}
                />
              </FormField>
            )}
            <div>
              <p className="mb-2 text-xs font-bold text-slate-600">فیلترهای این دسته</p>
              <FiltersEditor rows={form.filterRows} dispatch={form.dispatchFilters} error={errors.filters} />
            </div>
          </div>
        </ModalContent>
        <ModalFooter>
          <button
            type="button"
            onClick={form.close}
            disabled={form.isSubmitting}
            className="rounded-xl border border-sky-200 px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-sky-50">
            انصراف
          </button>
          <button
            type="submit"
            disabled={form.isSubmitting}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-700">
            {form.isSubmitting ? <TbLoader2 className="size-4 animate-spin" /> : <TbDeviceFloppy className="size-4" />}
            {editing ? "ذخیره تغییرات" : "ثبت دسته‌بندی"}
          </button>
        </ModalFooter>
      </form>
    </Modal>
  );
};

export default CategoryFormModal;
