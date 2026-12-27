import { LogoMark } from "./Logo.jsx";

// Modern branded loading: pulsing logo, animated progress bar, skeleton variant.
const Loading = ({ variant = "spinner", label = "در حال بارگذاری…", className = "" }) => {
  if (variant === "skeleton") {
    return (
      <div role="status" aria-label={label} className={`animate-pulse space-y-3 ${className}`}>
        <div className="h-4 w-2/3 rounded bg-brand-100" />
        <div className="h-4 w-full rounded bg-brand-100" />
        <div className="h-4 w-1/2 rounded bg-brand-100" />
        <span className="sr-only">{label}</span>
      </div>
    );
  }
  return (
    <div role="status" aria-label={label} className={`flex flex-col items-center justify-center gap-4 py-14 ${className}`}>
      <span className="animate-bounce"><LogoMark className="size-14 drop-shadow-lg" /></span>
      <span className="text-sm font-semibold text-brand-800">{label}</span>
      <span className="h-1.5 w-44 overflow-hidden rounded-full bg-brand-100" aria-hidden="true">
        <span className="block h-full w-1/2 rounded-full bg-gradient-to-l from-brand-600 to-accent-500 animate-[loading-slide_1.1s_ease-in-out_infinite]" />
      </span>
    </div>
  );
};
export default Loading;
