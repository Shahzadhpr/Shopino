import { TbPlus, TbTrash } from "react-icons/tb";
import { inputClass } from "./FormField";

// Editable key/value rows for product custom fields (attributes).
const KeyValuePairEditor = ({ pairs = [], onChange, keyPlaceholder = "نام ویژگی", valuePlaceholder = "مقدار" }) => {
  const update = (index, field, value) =>
    onChange(pairs.map((pair, i) => (i === index ? { ...pair, [field]: value } : pair)));
  const remove = (index) => onChange(pairs.filter((_, i) => i !== index));
  const add = () => onChange([...pairs, { key: "", value: "" }]);

  return (
    <div className="space-y-2">
      {pairs.map((pair, index) => (
        <div key={index} className="flex items-center gap-2">
          <input
            className={inputClass}
            placeholder={keyPlaceholder}
            aria-label={`${keyPlaceholder} ${index + 1}`}
            value={pair.key}
            maxLength={60}
            onChange={(event) => update(index, "key", event.target.value)}
          />
          <input
            className={inputClass}
            placeholder={valuePlaceholder}
            aria-label={`${valuePlaceholder} ${index + 1}`}
            value={pair.value}
            maxLength={200}
            onChange={(event) => update(index, "value", event.target.value)}
          />
          <button
            type="button"
            onClick={() => remove(index)}
            aria-label="حذف این ویژگی"
            className="flex size-10 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600">
            <TbTrash className="size-5" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="flex items-center gap-1.5 rounded-lg border border-dashed border-sky-300 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-sky-50">
        <TbPlus className="size-4" />
        افزودن ویژگی
      </button>
    </div>
  );
};

export default KeyValuePairEditor;
