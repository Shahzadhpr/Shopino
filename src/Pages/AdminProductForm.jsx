import { Link, useParams } from "react-router";
import { TbArrowRight, TbDeviceFloppy, TbLoader2 } from "react-icons/tb";
import useProductForm from "@/lib/Hooks/useProductForm";
import CascadeCategories from "@/Components/Templates/Admin/CascadeCategories";
import FormField, { inputClass } from "@/Components/Templates/Admin/FormField";
import ImageUpload from "@/Components/Templates/Admin/ImageUpload";
import KeyValuePairEditor from "@/Components/Templates/Admin/KeyValuePairEditor";
import SellerSearchSelect from "@/Components/Templates/Admin/SellerSearchSelect";
import { AdminCard, AdminError, AdminPageHeader } from "@/Components/Templates/Admin/States";

// Filter inputs generated from the leaf category's filter definitions.
const FilterFields = ({ filters, values, errors, onChange }) => {
  if (!filters.length) return null;
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {filters.map((filter) => {
        const value = values[filter.slug] || "";
        const error = errors[`filter-${filter.slug}`];
        if (filter.type === "radio" && Array.isArray(filter.options)) {
          return (
            <FormField key={filter.slug} label={`${filter.name}${filter.required ? " *" : ""}`} error={error}>
              <div className="flex flex-wrap gap-2 pt-1">
                {filter.options.map((option) => (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-sm after:content-none ${
                      value === option ? "border-blue-600 bg-sky-50 font-bold text-blue-800" : "border-sky-200 text-slate-600"
                    }`}>
                    <input
                      type="radio"
                      name={`filter-${filter.slug}`}
                      value={option}
                      checked={value === option}
                      onChange={() => onChange(filter.slug, option)}
                      className="accent-blue-600"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </FormField>
          );
        }
        if (Array.isArray(filter.options) && filter.options.length) {
          return (
            <FormField key={filter.slug} label={`${filter.name}${filter.required ? " *" : ""}`} error={error} htmlFor={`filter-${filter.slug}`}>
              <select
                id={`filter-${filter.slug}`}
                className={inputClass}
                value={value}
                onChange={(event) => onChange(filter.slug, event.target.value)}>
                <option value="">انتخاب کنید</option>
                {filter.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </FormField>
          );
        }
        return (
          <FormField key={filter.slug} label={`${filter.name}${filter.required ? " *" : ""}`} error={error} htmlFor={`filter-${filter.slug}`}>
            <input
              id={`filter-${filter.slug}`}
              className={inputClass}
              value={value}
              maxLength={200}
              onChange={(event) => onChange(filter.slug, event.target.value)}
            />
          </FormField>
        );
      })}
    </div>
  );
};

// Create/edit product page wired to useProductForm.
const AdminProductFormPage = () => {
  const { productId } = useParams();
  const form = useProductForm(productId || null);
  const { values, errors } = form;

  if (form.isLoading) {
    return (
      <div className="space-y-4" role="status" aria-label="در حال بارگذاری محصول">
        <div className="h-10 w-64 animate-pulse rounded-xl bg-sky-100" />
        <div className="h-96 animate-pulse rounded-2xl bg-sky-100" />
      </div>
    );
  }
  if (form.loadError) {
    return (
      <AdminCard>
        <AdminError error={form.loadError} onRetry={() => window.location.reload()} />
      </AdminCard>
    );
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    form.submit();
  };

  return (
    <>
      <AdminPageHeader
        title={form.isEdit ? "ویرایش محصول" : "محصول جدید"}
        description={form.isEdit ? "تغییرات محصول را ذخیره کنید" : "محصول تازه‌ای به فروشگاه اضافه کنید"}
        action={
          <Link
            to="/admin/products"
            className="flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-sky-50">
            <TbArrowRight className="size-5" />
            بازگشت به محصولات
          </Link>
        }
      />
      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 items-start gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <AdminCard className="space-y-4 p-5">
            <h2 className="font-bold text-slate-800">اطلاعات اصلی</h2>
            <FormField label="نام محصول *" error={errors.name} htmlFor="product-name">
              <input
                id="product-name"
                className={inputClass}
                value={values.name}
                maxLength={120}
                placeholder="مثلاً گوشی موبایل آیفون ۱۵"
                onChange={(event) => form.setField("name", event.target.value)}
              />
            </FormField>
            <FormField label="اسلاگ (نشانی محصول) *" error={errors.slug} htmlFor="product-slug" hint="از نام محصول ساخته می‌شود؛ قابل ویرایش است">
              <input
                id="product-slug"
                className={`${inputClass} text-left`}
                dir="ltr"
                value={values.slug}
                maxLength={120}
                onChange={(event) => form.setField("slug", event.target.value)}
              />
            </FormField>
            <FormField label="توضیحات" error={errors.description} htmlFor="product-description">
              <textarea
                id="product-description"
                className="min-h-32 w-full rounded-xl border border-sky-200 px-3 py-2 text-sm leading-7 focus:border-blue-500 focus:ring-4 focus:ring-sky-400/30"
                value={values.description}
                maxLength={5000}
                placeholder="توضیحات محصول را به‌صورت متن ساده بنویسید…"
                onChange={(event) => form.setField("description", event.target.value)}
              />
            </FormField>
          </AdminCard>

          <AdminCard className="space-y-4 p-5">
            <h2 className="font-bold text-slate-800">دسته‌بندی و فیلترها</h2>
            {form.categoriesError ? (
              <AdminError error={form.categoriesError} onRetry={form.reloadCategories} />
            ) : (
              <>
                <CascadeCategories
                  tree={form.categories}
                  path={values.categoryPath}
                  onChange={form.setCategoryPath}
                  error={errors.subCategory}
                  isLoading={form.categoriesLoading}
                />
                <FilterFields
                  filters={form.leafFilters}
                  values={values.filterValues}
                  errors={errors}
                  onChange={form.setFilterValue}
                />
              </>
            )}
          </AdminCard>

          <AdminCard className="space-y-4 p-5">
            <h2 className="font-bold text-slate-800">ویژگی‌های محصول</h2>
            <KeyValuePairEditor
              pairs={values.customPairs}
              onChange={(pairs) => form.setField("customPairs", pairs)}
            />
          </AdminCard>
        </div>

        <div className="space-y-4">
          <AdminCard className="space-y-3 p-5">
            <h2 className="font-bold text-slate-800">تصاویر محصول {form.isEdit ? "" : "*"}</h2>
            <ImageUpload
              images={values.images}
              onChange={(images) => form.setField("images", images)}
              error={errors.images}
            />
            {form.isEdit && (
              <p className="text-xs leading-5 text-slate-400">
                تصویر جدید که اضافه کنید همراه فرم ارسال می‌شود؛ حذف تصویر موجود از سمت سرور پشتیبانی نمی‌شود.
              </p>
            )}
          </AdminCard>

          <AdminCard className="space-y-4 p-5">
            <h2 className="font-bold text-slate-800">فروشنده و قیمت</h2>
            <FormField label="فروشنده اصلی *">
              <SellerSearchSelect
                value={values.seller}
                onChange={(option) => form.setField("seller", option)}
                error={errors.sellerId}
              />
            </FormField>
            {form.otherSellersCount > 0 && (
              <p className="rounded-xl bg-sky-50 px-3 py-2 text-xs leading-5 text-slate-500">
                این محصول {form.otherSellersCount} فروشنده دیگر هم دارد؛ آن‌ها بدون تغییر حفظ می‌شوند و فقط فروشنده اصلی ویرایش می‌شود.
              </p>
            )}
            <FormField label="قیمت (تومان) *" error={errors.price} htmlFor="product-price">
              <input
                id="product-price"
                className={inputClass}
                inputMode="numeric"
                dir="ltr"
                value={values.price}
                placeholder="1000000"
                onChange={(event) => form.setField("price", event.target.value)}
              />
            </FormField>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="موجودی *" error={errors.stock} htmlFor="product-stock">
                <input
                  id="product-stock"
                  className={inputClass}
                  inputMode="numeric"
                  dir="ltr"
                  value={values.stock}
                  placeholder="10"
                  onChange={(event) => form.setField("stock", event.target.value)}
                />
              </FormField>
              <FormField label="تخفیف (٪)" error={errors.discount} htmlFor="product-discount" hint={form.isEdit ? undefined : "هنگام ویرایش قابل تنظیم است"}>
                <input
                  id="product-discount"
                  className={inputClass}
                  inputMode="numeric"
                  dir="ltr"
                  value={values.discount}
                  disabled={!form.isEdit}
                  onChange={(event) => form.setField("discount", event.target.value)}
                />
              </FormField>
            </div>
          </AdminCard>

          <button
            type="submit"
            disabled={form.isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-700">
            {form.isSubmitting ? <TbLoader2 className="size-5 animate-spin" /> : <TbDeviceFloppy className="size-5" />}
            {form.isEdit ? "ذخیره تغییرات" : "ثبت محصول"}
          </button>
        </div>
      </form>
    </>
  );
};

export default AdminProductFormPage;
