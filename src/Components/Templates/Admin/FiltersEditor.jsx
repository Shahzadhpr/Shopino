import { TbPlus, TbTrash } from "react-icons/tb";
import { slugify } from "@/lib/productForm";
import FormField, { inputClass } from "./FormField";

// Editor for a category's filter definitions (name/slug/type/options/required).
const FiltersEditor = ({ rows = [], dispatch, error }) => {
  const update = (index, field, value) => {
    dispatch({ type: "update", index, field, value });
    // Filter slug follows its name while it still looks auto-generated.
    if (field === "name") {
      const current = rows[index];
      if (!current.slug || current.slug === slugify(current.name)) {
        dispatch({ type: "update", index, field: "slug", value: slugify(value) });
      }
    }
  };

  return (
    <div className="space-y-3">
      {rows.length === 0 && (
        <p className="rounded-xl bg-sky-50 px-3 py-2 text-xs leading-5 text-slate-500">
          فیلتری تعریف نشده است. فیلترها در فرم محصول و جست‌وجوی فروشگاه استفاده می‌شوند؛ مثلاً «حافظه» با گزینه‌های 128GB و 256GB.
        </p>
      )}
      {rows.map((row, index) => (
        <div key={index} className="space-y-3 rounded-2xl border border-sky-100 p-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-slate-500">فیلتر {index + 1}</p>
            <button
              type="button"
              onClick={() => dispatch({ type: "remove", index })}
              aria-label={`حذف فیلتر ${index + 1}`}
              className="flex size-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600">
              <TbTrash className="size-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FormField label="نام فیلتر" htmlFor={`filter-name-${index}`}>
              <input
                id={`filter-name-${index}`}
                className={inputClass}
                value={row.name}
                maxLength={60}
                placeholder="مثلاً حافظه"
                onChange={(event) => update(index, "name", event.target.value)}
              />
            </FormField>
            <FormField label="اسلاگ فیلتر" htmlFor={`filter-slug-${index}`}>
              <input
                id={`filter-slug-${index}`}
                className={`${inputClass} text-left`}
                dir="ltr"
                value={row.slug}
                maxLength={60}
                placeholder="storage"
                onChange={(event) => update(index, "slug", event.target.value)}
              />
            </FormField>
            <FormField label="نوع نمایش" htmlFor={`filter-type-${index}`}>
              <select
                id={`filter-type-${index}`}
                className={inputClass}
                value={row.type}
                onChange={(event) => update(index, "type", event.target.value)}>
                <option value="selectbox">کشویی (Select)</option>
                <option value="radio">دکمه‌ای (Radio)</option>
              </select>
            </FormField>
            <FormField label="گزینه‌ها (با ویرگول جدا کنید)" htmlFor={`filter-options-${index}`}>
              <input
                id={`filter-options-${index}`}
                className={inputClass}
                value={row.optionsText}
                maxLength={300}
                placeholder="128GB، 256GB، 512GB"
                onChange={(event) => update(index, "optionsText", event.target.value)}
              />
            </FormField>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600 after:content-none">
            <input
              type="checkbox"
              checked={row.required}
              onChange={(event) => update(index, "required", event.target.checked)}
              className="size-4 accent-blue-600"
            />
            پر کردن این فیلتر در فرم محصول الزامی است
          </label>
        </div>
      ))}
      <button
        type="button"
        onClick={() => dispatch({ type: "add" })}
        className="flex items-center gap-1.5 rounded-lg border border-dashed border-sky-300 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-sky-50">
        <TbPlus className="size-4" />
        افزودن فیلتر
      </button>
      {error && (
        <p role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};

export default FiltersEditor;
