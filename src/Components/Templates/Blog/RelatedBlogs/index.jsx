import SectionTitle from "@/Components/Common/SectionTitle";
import RelatedBlogCard from "./RelatedBlogCard";

// Related articles rail at the end of a blog post.
const RelatedBlogs = ({ articles = [] }) => {
  if (!articles.length) return null;
  return (
    <section className="space-y-6">
      <SectionTitle text="مقالات مرتبط" description="اگر این مطلب را پسندیدید، این‌ها را هم بخوانید." />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <RelatedBlogCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
};

export default RelatedBlogs;
