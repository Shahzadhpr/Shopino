import sampleArticles from "@/Components/Templates/Blog/data";

// Admin-managed article store: seeded with sample magazine articles and
// persisted in localStorage, so admin add/edit/delete shows on the shop,
// magazine section and related-articles everywhere. A real backend would
// replace this module with API calls of the same shape.
const KEY = "shopino-articles-v1";

const storage = () => {
  try { return globalThis.localStorage ?? null; } catch { return null; }
};

// All articles: admin-saved list when present, otherwise the sample seed.
export const loadArticles = () => {
  const raw = storage()?.getItem(KEY);
  if (!raw) return sampleArticles;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : sampleArticles;
  } catch { return sampleArticles; }
};

const save = (articles) => { storage()?.setItem(KEY, JSON.stringify(articles)); return articles; };

// Create or update one article by id; returns the full list.
export const saveArticle = (article) => {
  const list = loadArticles();
  const index = list.findIndex((a) => a.id === article.id);
  return save(index >= 0 ? list.map((a) => (a.id === article.id ? article : a)) : [article, ...list]);
};

// Delete one article and drop it from other articles' related lists.
export const deleteArticle = (id) =>
  save(loadArticles().filter((a) => a.id !== id).map((a) => ({ ...a, relatedIds: (a.relatedIds ?? []).filter((r) => r !== id) })));

// Slug id for a new article title, unique against the current list.
export const newArticleId = (title, list = loadArticles()) => {
  const base = title.trim().toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, "-").replace(/^-|-$/g, "") || "article";
  let id = base, n = 2;
  while (list.some((a) => a.id === id)) id = `${base}-${n++}`;
  return id;
};
