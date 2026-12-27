// Reusable loading indicator: spinner for waits, skeleton for content placeholders.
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
    <div
      role="status"
      aria-label={label}
      className={`flex flex-col items-center justify-center gap-3 py-10 ${className}`}>
      <span className="size-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
      <span className="text-sm text-muted">{label}</span>
    </div>
  );
};

export default Loading;
