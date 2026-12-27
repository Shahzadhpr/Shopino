import { Link, useParams } from "react-router";
import { toast } from "sonner";
import { TbArrowRight, TbCalendar, TbClockHour4, TbRefresh, TbShare, TbTag } from "react-icons/tb";

import { BlogPageSkeleton } from "@/Components/Common/Skeleton";
import BlogBanner from "@/Components/Templates/Blog/Banner";
import Title from "@/Components/Templates/Blog/Title";
import Content from "@/Components/Templates/Blog/Content";
import RelatedBlogs from "@/Components/Templates/Blog/RelatedBlogs";
import { useBlogPost } from "@/lib/Hooks/useBlog";

// Blog detail: local article by id, share, tags, and related posts.
const BlogPage = () => {
  const { blogID } = useParams();
  const { status, data, retry } = useBlogPost(blogID);

  if (status === "loading") return <BlogPageSkeleton />;

  if (status === "error") {
    return (
      <main className="container mt-24 mb-14 space-y-4 text-center">
        <p className="font-extrabold text-red-700">بارگذاری مقاله با مشکل مواجه شد.</p>
        <button
          type="button"
          onClick={retry}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
        >
          <TbRefresh aria-hidden="true" />
          تلاش دوباره
        </button>
      </main>
    );
  }

  const { post, related } = data;
  if (!post) {
    return (
      <main className="container mt-24 mb-14 space-y-4 text-center">
        <h1 className="text-2xl font-black text-slate-800">این مقاله پیدا نشد</h1>
        <p className="text-sm text-slate-500">شاید نشانی را اشتباه وارد کرده‌اید یا مقاله حذف شده است.</p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
        >
          <TbArrowRight aria-hidden="true" />
          بازگشت به مجله شاپینو
        </Link>
      </main>
    );
  }

  // Native share sheet when available, clipboard copy otherwise.
  const sharePost = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, text: post.excerpt, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("نشانی مقاله کپی شد");
      }
    } catch {
      // User dismissed the share sheet; nothing to report.
    }
  };

  return (
    <main id="blog-page" className="container mt-24 mb-14 space-y-8 ">
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline">
        <TbArrowRight aria-hidden="true" />
        بازگشت به مجله شاپینو
      </Link>

      <article className="mx-auto max-w-4xl space-y-6">
        <BlogBanner imageSrc={post.image} alt={post.imageAlt || post.title} />
        <div className="space-y-4">
          <span className="inline-block rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-blue-700">
            {post.category}
          </span>
          <Title text={post.title} />
          <p className="text-sm leading-7 text-slate-500">{post.excerpt}</p>
          <div className="flex flex-wrap items-center gap-4 border-y border-sky-100 py-3 text-xs text-slate-500">
            <span className="font-bold text-slate-700">{post.author}</span>
            <span className="flex items-center gap-1">
              <TbCalendar aria-hidden="true" />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <TbClockHour4 aria-hidden="true" />
              {post.readMinutes.toLocaleString("fa-IR")} دقیقه مطالعه
            </span>
            <button
              type="button"
              onClick={sharePost}
              className="mr-auto flex items-center gap-2 rounded-xl border border-sky-100 px-3 py-2 font-bold text-blue-700 duration-150 hover:bg-sky-50"
            >
              <TbShare aria-hidden="true" />
              اشتراک‌گذاری
            </button>
          </div>
        </div>

        <Content paragraphs={post.content} />

        {post.tags?.length ? (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <TbTag aria-hidden="true" className="text-slate-400" />
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-slate-600">
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </article>

      <RelatedBlogs articles={related} />
    </main>
  );
};

export default BlogPage;
