import articles, { BLOG_CATEGORIES } from "@/Components/Templates/Blog/data";

// Local article source (no blog API exists yet); async shape mirrors a future API.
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

export const getBlogPosts = async (filters = {}) => filterArticles(articles, filters);

export const getBlogPost = async (id) => articles.find((article) => article.id === id) || null;

// Same-category articles first, then the rest, excluding the current one.
export const getRelatedPosts = async (id, count = 3) => {
  const current = articles.find((article) => article.id === id);
  if (!current) return articles.slice(0, count);
  const same = articles.filter((a) => a.id !== id && a.category === current.category);
  const rest = articles.filter((a) => a.id !== id && a.category !== current.category);
  return [...same, ...rest].slice(0, count);
};
