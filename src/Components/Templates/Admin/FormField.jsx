// Shared admin form field: label, control, and inline error message.
export const inputClass =
  "h-11 w-full rounded-xl border border-sky-200 bg-white px-3 text-sm text-slate-800 transition focus:border-blue-500 focus:ring-4 focus:ring-sky-400/30 disabled:bg-sky-50 disabled:text-slate-400";

const FormField = ({ label, error, hint, children, htmlFor }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-bold text-slate-600 after:content-none">
      {label}
    </label>
    {children}
    {hint && !error && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    {error && (
      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
        {error}
      </p>
    )}
  </div>
);

export default FormField;
