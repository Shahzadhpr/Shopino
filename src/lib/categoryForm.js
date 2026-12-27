import { rowsToFilters } from "./filtersReducer";

// Multipart payload for root categories (POST/PUT /v1/category/).
export const buildCategoryFormData = (values) => {
  const formData = new FormData();
  formData.append("title", values.title.trim());
  formData.append("slug", values.slug.trim());
  formData.append("description", (values.description || "").trim());
  formData.append("filters", JSON.stringify(rowsToFilters(values.filterRows)));
  if (values.iconFile) formData.append("icon", values.iconFile);
  return formData;
};

// JSON payload for sub categories (POST/PUT /v1/category/sub).
export const buildSubCategoryPayload = (values) => ({
  title: values.title.trim(),
  slug: values.slug.trim(),
  parent: values.parentId,
  description: (values.description || "").trim(),
  filters: rowsToFilters(values.filterRows),
});

// Keep tree branches that match the search text (ancestors included).
export const filterCategoryTree = (tree = [], query = "") => {
  const needle = query.trim().toLowerCase();
  if (!needle) return tree;
  const walk = (nodes) =>
    nodes.flatMap((node) => {
      const children = walk(node.subCategories || []);
      const matches =
        node.title.toLowerCase().includes(needle) || node.slug.toLowerCase().includes(needle);
      if (!matches && !children.length) return [];
      return [{ ...node, subCategories: matches ? node.subCategories : children }];
    });
  return walk(tree);
};
