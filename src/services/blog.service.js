import { BLOG_CATEGORIES } from "@/Components/Templates/Blog/data";
import { loadArticles } from "./articleStore";

// Articles come from the admin-managed store (seeded with samples).
export const getBlogCategories = () => BLOG_CATEGORIES;

// Filter articles by category and a free-text search over title/excerpt/tags.
export const filterArticles = (list, { category = "همه", search = "" } = {}) => {
  const query = search.trim().toLowerCase();
  return list.filter((article) => {
    const inCategory = category === "همه" || article.category === category;
    const inSearch =
      !query ||
      [article.title, article.excerpt, article.category, ...(article.tags || [])]
        .join(" ")
        .toLowerCase()
        .includes(query);
    return inCategory && inSearch;
  });
};

export const getBlogPosts = async (filters = {}) => filterArticles(loadArticles(), filters);

export const getBlogPost = async (id) => loadArticles().find((article) => article.id === id) || null;

// Related: admin-chosen first, then same category, then the rest.
export const getRelatedPosts = async (id, count = 3) => {
  const articles = loadArticles();
  const current = articles.find((article) => article.id === id);
  if (!current) return articles.slice(0, count);
  const chosen = (current.relatedIds ?? []).map((rid) => articles.find((a) => a.id === rid)).filter(Boolean);
  const same = articles.filter((a) => a.id !== id && a.category === current.category && !chosen.includes(a));
  const rest = articles.filter((a) => a.id !== id && a.category !== current.category && !chosen.includes(a));
  return [...chosen, ...same, ...rest].slice(0, count);
};
