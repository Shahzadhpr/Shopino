import { useRef } from "react";
import AsyncSelect from "react-select/async";
import { searchSellers } from "@/services/admin.service";

// Async seller search (React-Select) backed by GET /v1/sellers/search.
const SellerSearchSelect = ({ value, onChange, error }) => {
  const timerRef = useRef(null);

  // Debounce typing so we do not hit the API on every keystroke.
  const loadOptions = (inputValue) =>
    new Promise((resolve) => {
      clearTimeout(timerRef.current);
      const query = inputValue.trim();
      if (query.length < 2) {
        resolve([]);
        return;
      }
      timerRef.current = setTimeout(async () => {
        try {
          resolve(await searchSellers(query));
        } catch {
          resolve([]);
        }
      }, 350);
    });

  return (
    <div>
      <AsyncSelect
        cacheOptions
        defaultOptions={false}
        loadOptions={loadOptions}
        value={value}
        onChange={onChange}
        isClearable
        isRtl
        placeholder="نام یا موبایل فروشنده را جست‌وجو کنید…"
        noOptionsMessage={({ inputValue }) =>
          inputValue.trim().length < 2 ? "حداقل ۲ حرف بنویسید" : "فروشنده‌ای یافت نشد"
        }
        loadingMessage={() => "در حال جست‌وجو…"}
        aria-label="جست‌وجوی فروشنده"
        styles={{
          control: (base, state) => ({
            ...base,
            minHeight: 44,
            borderRadius: 12,
            borderColor: error ? "#fca5a5" : state.isFocused ? "#3b82f6" : "#bae6fd",
            boxShadow: state.isFocused ? "0 0 0 4px rgb(56 189 248 / 0.3)" : "none",
            fontSize: 14,
          }),
          menu: (base) => ({ ...base, borderRadius: 12, overflow: "hidden", zIndex: 30 }),
          option: (base, state) => ({
            ...base,
            fontSize: 14,
            backgroundColor: state.isSelected ? "#2563eb" : state.isFocused ? "#f0f9ff" : "white",
            color: state.isSelected ? "white" : "#334155",
          }),
        }}
      />
      {error && (
        <p role="alert" className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};

export default SellerSearchSelect;
