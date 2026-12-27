import { categoryOptions } from "@/lib/categoryTree";
import FormField, { inputClass } from "./FormField";

const LEVELS = ["دسته اصلی", "زیردسته", "دسته نهایی"];

// Three-level cascade selects over the category tree; leaf id is the value.
const CascadeCategories = ({ tree = [], path = [], onChange, error, isLoading = false }) => {
  const handleSelect = (level, id) => {
    // Changing a level clears every deeper selection.
    const next = [...path.slice(0, level), id].filter(Boolean);
    onChange(next);
  };

  return (
    <div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {LEVELS.map((label, level) => {
          const parentId = level === 0 ? null : path[level - 1];
          const options = categoryOptions(tree, parentId);
          const disabled = isLoading || (level > 0 && !parentId) || options.length === 0;
          return (
            <FormField key={label} label={label} htmlFor={`cascade-${level}`}>
              <select
                id={`cascade-${level}`}
                className={inputClass}
                disabled={disabled}
                value={path[level] || ""}
                onChange={(event) => handleSelect(level, event.target.value)}>
                <option value="">{isLoading ? "در حال بارگذاری…" : `انتخاب ${label}`}</option>
                {options.map((node) => (
                  <option key={node.id} value={node.id}>
                    {node.title}
                  </option>
                ))}
              </select>
            </FormField>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
      <p className="mt-1 text-xs text-slate-400">محصول زیر «دسته نهایی» ثبت می‌شود؛ هر سه سطح را انتخاب کنید.</p>
    </div>
  );
};

export default CascadeCategories;
