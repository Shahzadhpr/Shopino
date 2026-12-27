import { useMemo, useState } from "react";
import { TbRefresh, TbSearch, TbSearchOff } from "react-icons/tb";

import SectionTitle from "@/Components/Common/SectionTitle";
import { BlogCardSkeleton } from "@/Components/Common/Skeleton";
import RelatedBlogCard from "@/Components/Templates/Blog/RelatedBlogs/RelatedBlogCard";
import { useBlogPosts } from "@/lib/Hooks/useBlog";
import { getBlogCategories } from "@/services/blog.service";

// Blog index: search + category filter over the local article source.
const BlogListPage = () => {
  const [category, setCategory] = useState("همه");
  const [search, setSearch] = useState("");
  const categories = useMemo(() => getBlogCategories(), []);
  const { status, data: articles, retry } = useBlogPosts({ category, search });

  return (
    <main id="blog-list" className="container mt-24 mb-14 space-y-8 ">
      <SectionTitle
        text="مجله شاپینو"
        description="راهنمای خرید، نکته‌های فناوری و تجربه‌های فروشندگان؛ هر هفته مطلب تازه‌ای برای خرید هوشمندانه‌تر."
      />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="دسته‌بندی مقالات">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-full px-4 py-2 text-sm font-bold duration-150 ${
                category === item
                  ? "bg-blue-600 text-white shadow-md shadow-sky-200"
                  : "border border-sky-100 bg-white text-slate-600 hover:border-sky-300 hover:text-blue-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="relative block w-full max-w-sm">
          <span className="sr-only">جستجو در مقالات</span>
          <TbSearch aria-hidden="true" className="absolute top-1/2 right-3 -translate-y-1/2 text-lg text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="جستجو در مقالات…"
            className="h-11 w-full rounded-xl border border-sky-100 bg-white pr-10 pl-4 text-sm duration-150 focus:border-sky-300 focus:ring-4 focus:ring-sky-400/30 focus:outline-none"
          />
        </label>
      </div>

      {status === "loading" ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="در حال بارگذاری مقالات">
          {Array.from({ length: 6 }).map((_, index) => (
            <BlogCardSkeleton key={index} />
          ))}
        </div>
      ) : status === "error" ? (
        <div className="space-y-4 rounded-3xl border border-red-100 bg-red-50/60 p-8 text-center">
          <p className="font-bold text-red-700">بارگذاری مقالات با مشکل مواجه شد.</p>
          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
          >
            <TbRefresh aria-hidden="true" />
            تلاش دوباره
          </button>
        </div>
      ) : articles.length === 0 ? (
        <div className="space-y-3 rounded-3xl border border-sky-100 bg-sky-50/50 p-10 text-center">
          <TbSearchOff aria-hidden="true" className="mx-auto text-5xl text-sky-400" />
          <p className="font-extrabold text-slate-700">مقاله‌ای با این جستجو پیدا نشد</p>
          <p className="text-sm text-slate-500">عبارت دیگری امتحان کنید یا دسته‌بندی را روی «همه» بگذارید.</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("همه");
            }}
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
          >
            نمایش همه مقالات
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <RelatedBlogCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </main>
  );
};

export default BlogListPage;
