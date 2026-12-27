// Skeleton placeholder for one product card while API data loads.
export const ProductCardSkeleton = () => (
  <div className="w-full animate-pulse space-y-3 rounded-2xl border border-sky-100 bg-white p-3" aria-hidden="true">
    <div className="h-36 rounded-xl bg-sky-100" />
    <div className="h-4 w-4/5 rounded bg-sky-100" />
    <div className="h-4 w-3/5 rounded bg-sky-100" />
    <div className="h-5 w-2/5 rounded bg-sky-100" />
  </div>
);

// Row of product skeletons matching the home product rails.
export const ProductRailSkeleton = ({ count = 5 }) => (
  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" role="status" aria-label="در حال بارگذاری محصولات">
    {Array.from({ length: count }).map((_, index) => (
      <ProductCardSkeleton key={index} />
    ))}
  </div>
);

// Generic block skeleton for text sections.
export const BlockSkeleton = ({ className = "h-40" }) => (
  <div className={`w-full animate-pulse rounded-2xl bg-sky-100 ${className}`} aria-hidden="true" />
);
