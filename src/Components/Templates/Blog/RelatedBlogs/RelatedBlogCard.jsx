import { Link } from "react-router";
import { TbCalendar, TbClockHour4 } from "react-icons/tb";

// Article card used by the blog list and related-posts rail.
const RelatedBlogCard = ({ article }) => {
  if (!article) return null;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm duration-200 hover:-translate-y-1 hover:shadow-md hover:shadow-sky-100">
      <Link to={`/blog/${article.id}`} className="block" aria-label={article.title}>
        <div className="relative aspect-[3/2] overflow-hidden">
          <img
            src={article.image}
            alt={article.imageAlt || article.title}
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            className="size-full object-cover duration-300 group-hover:scale-105"
          />
          <span className="absolute top-3 right-3 rounded-full bg-blue-600/90 px-3 py-1 text-xs font-bold text-white">
            {article.category}
          </span>
        </div>
      </Link>
      <div className="flex grow flex-col gap-2 p-5">
        <Link to={`/blog/${article.id}`} className="font-bold leading-7 text-slate-800 hover:text-blue-700">
          {article.title}
        </Link>
        <p className="line-clamp-2 text-sm leading-6 text-slate-500">{article.excerpt}</p>
        <div className="mt-auto flex items-center gap-4 pt-2 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <TbCalendar aria-hidden="true" />
            {article.date}
          </span>
          <span className="flex items-center gap-1">
            <TbClockHour4 aria-hidden="true" />
            {article.readMinutes.toLocaleString("fa-IR")} دقیقه مطالعه
          </span>
          <span className="mr-auto font-medium text-slate-500">{article.author}</span>
        </div>
      </div>
    </article>
  );
};

export default RelatedBlogCard;
