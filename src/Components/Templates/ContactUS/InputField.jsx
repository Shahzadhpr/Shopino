import { useId } from "react";

// Labelled contact input with field-level Persian error text.
const InputField = ({
  label,
  onChange,
  placeholder,
  value,
  name,
  type = "text",
  error,
  autoComplete,
  inputMode,
  maxLength,
  dir,
}) => {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="w-full space-y-2">
      <label htmlFor={id} className="block text-xs font-medium text-muted select-none">
        {label}:
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder || "لطفاً این فیلد را تکمیل کنید"}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        dir={dir}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`h-11 w-full rounded-xl border bg-white px-4 text-sm duration-150 focus:ring-4 focus:outline-none ${
          error
            ? "border-red-300 focus:ring-red-200/60"
            : "border-brand-100 focus:border-brand-200 focus:ring-brand-300/30"
        }`}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default InputField;
