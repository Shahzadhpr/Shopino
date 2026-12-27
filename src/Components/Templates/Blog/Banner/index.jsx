// Article hero image with a soft blue overlay.
const BlogBanner = ({ imageSrc, alt }) => (
  <div className="relative h-64 w-full overflow-hidden rounded-3xl sm:h-80 lg:h-96">
    <img src={imageSrc} alt={alt} width={1200} height={800} fetchPriority="high" decoding="async" className="size-full object-cover" />
    <div className="absolute inset-0 bg-linear-to-t from-brand-950/50 via-transparent to-transparent" aria-hidden="true" />
  </div>
);

export default BlogBanner;
