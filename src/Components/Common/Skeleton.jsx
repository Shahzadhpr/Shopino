// Skeleton placeholder for one product card while API data loads.
export const ProductCardSkeleton = () => (
  <div className="w-full animate-pulse space-y-3 rounded-xl border border-line bg-white p-3" aria-hidden="true">
    <div className="h-36 rounded-xl bg-brand-100" />
    <div className="h-4 w-4/5 rounded bg-brand-100" />
    <div className="h-4 w-3/5 rounded bg-brand-100" />
    <div className="h-5 w-2/5 rounded bg-brand-100" />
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
  <div className={`w-full animate-pulse rounded-xl bg-brand-100 ${className}`} aria-hidden="true" />
);

// Full product-page skeleton: gallery, details column, and sidebar.
export const ProductPageSkeleton = () => (
  <main className="container my-10 grid grid-cols-1 gap-5 lg:grid-cols-8" role="status" aria-label="در حال بارگذاری محصول">
    <section className="space-y-5 lg:col-span-6">
      <div className="grid animate-pulse grid-cols-1 gap-6 rounded-xl border border-line bg-white p-5 sm:grid-cols-2">
        <div className="h-80 rounded-xl bg-brand-100" />
        <div className="space-y-4">
          <div className="h-6 w-4/5 rounded bg-brand-100" />
          <div className="h-4 w-2/5 rounded bg-brand-100" />
          <div className="h-24 rounded-xl bg-brand-50" />
          <div className="h-10 w-3/5 rounded bg-brand-100" />
        </div>
      </div>
      <BlockSkeleton className="h-48" />
      <BlockSkeleton className="h-64" />
    </section>
    <aside className="animate-pulse space-y-4 rounded-xl border border-line bg-white p-5 lg:col-span-2">
      <div className="h-16 rounded-xl bg-brand-100" />
      <div className="h-10 rounded-xl bg-brand-100" />
      <div className="h-11 rounded-xl bg-brand-200" />
    </aside>
  </main>
);

// One comment placeholder while the first cursor page loads.
export const CommentSkeleton = () => (
  <div className="animate-pulse space-y-3 rounded-xl border border-line bg-white p-4" aria-hidden="true">
    <div className="flex items-center gap-3">
      <div className="size-10 rounded-full bg-brand-100" />
      <div className="h-4 w-32 rounded bg-brand-100" />
    </div>
    <div className="h-4 w-full rounded bg-brand-50" />
    <div className="h-4 w-3/5 rounded bg-brand-50" />
  </div>
);

// Article card placeholder while the blog list loads.
export const BlogCardSkeleton = () => (
  <div className="animate-pulse space-y-3 overflow-hidden rounded-xl border border-line bg-white" aria-hidden="true">
    <div className="h-44 bg-brand-100" />
    <div className="space-y-3 p-5">
      <div className="h-4 w-4/5 rounded bg-brand-100" />
      <div className="h-4 w-full rounded bg-brand-50" />
      <div className="h-4 w-3/5 rounded bg-brand-50" />
    </div>
  </div>
);

// Blog detail placeholder: banner, title, and body lines.
export const BlogPageSkeleton = () => (
  <main className="container mt-24 mb-14 space-y-6" role="status" aria-label="در حال بارگذاری مقاله">
    <div className="h-72 animate-pulse rounded-3xl bg-brand-100" />
    <div className="h-8 w-2/3 animate-pulse rounded bg-brand-100" />
    <BlockSkeleton className="h-64" />
  </main>
);
