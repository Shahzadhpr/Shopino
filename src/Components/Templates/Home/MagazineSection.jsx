import { Link } from "react-router";
import { TbCalendar, TbChevronLeft, TbClockHour4 } from "react-icons/tb";
import ProductImage from "@/Components/Common/ProductImage";
import SectionTitle from "@/Components/Common/SectionTitle";
import { useBlogPosts } from "@/lib/Hooks/useBlog";
import { toFa } from "@/lib/format";

// Magazine rows on the home page: cover thumb, meta, title and excerpt.
const MagazineSection = () => {
  const { status, data: articles } = useBlogPosts({ category: "همه", search: "" });
  const posts = (articles ?? []).slice(0, 3);
  if (status === "success" && !posts.length) return null;

  return (
    <section className="container my-14" aria-label="مجله شاپینو">
      <SectionTitle
        text="مجله شاپینو"
        description="راهنمای خرید و نکته‌های کاربردی برای انتخاب هوشمندانه‌تر"
        href="/blog"
        linkText="همه مقالات"
      />
      <div className="mt-4">
        {status === "loading" ? (
          <div className="space-y-4 py-4" role="status" aria-label="در حال بارگذاری مقالات">
            {[0, 1, 2].map((item) => (
              <div key={item} className="h-32 animate-pulse rounded-3xl bg-brand-50" />
            ))}
          </div>
        ) : (
          <ul className="divide-y divide-line/80">
            {posts.map((article) => (
              <li key={article.id}>
                <Link
                  to={`/blog/${article.id}`}
                  className="group flex items-center gap-4 rounded-3xl px-2 py-5 transition-colors hover:bg-surface sm:gap-6 sm:px-4"
                >
                  <ProductImage
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={1200}
                    height={800}
                    className="aspect-[3/2] w-28 shrink-0 rounded-2xl object-cover shadow-soft transition duration-300 group-hover:scale-[1.03] sm:w-44"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                      <span className="font-bold text-brand-700">{article.category}</span>
                      <span className="flex items-center gap-1">
                        <TbCalendar aria-hidden="true" />
                        {article.date}
                      </span>
                      <span className="hidden items-center gap-1 sm:flex">
                        <TbClockHour4 aria-hidden="true" />
                        {toFa(article.readMinutes)} دقیقه مطالعه
                      </span>
                    </span>
                    <span className="mt-2 line-clamp-2 block text-[15px] leading-7 font-bold text-ink transition-colors group-hover:text-brand-700 sm:text-base">
                      {article.title}
                    </span>
                    <span className="mt-1 line-clamp-2 hidden text-sm leading-7 text-muted sm:block">
                      {article.excerpt}
                    </span>
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted shadow-soft transition duration-300 group-hover:border-brand-300 group-hover:text-brand-700">
                    <TbChevronLeft aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default MagazineSection;
