// Helpers for the 3-level category tree (category -> sub -> leaf).

// Find the id path [rootId, subId, leafId] that leads to a category id.
export const findCategoryPath = (tree = [], targetId) => {
  if (!targetId) return [];
  for (const node of tree) {
    if (node.id === targetId) return [node.id];
    const childPath = findCategoryPath(node.subCategories || [], targetId);
    if (childPath.length) return [node.id, ...childPath];
  }
  return [];
};

// Find one node by id anywhere in the tree.
export const findCategoryNode = (tree = [], targetId) => {
  for (const node of tree) {
    if (node.id === targetId) return node;
    const found = findCategoryNode(node.subCategories || [], targetId);
    if (found) return found;
  }
  return null;
};

// Options for one cascade level given the selected parent id.
export const categoryOptions = (tree = [], parentId = null) => {
  if (!parentId) return tree;
  return findCategoryNode(tree, parentId)?.subCategories || [];
};

// Flatten the tree with a readable "parent / child / leaf" title path.
export const flattenCategories = (tree = [], parents = []) =>
  tree.flatMap((node) => {
    const path = [...parents, node.title];
    return [
      { ...node, path, depth: parents.length },
      ...flattenCategories(node.subCategories || [], path),
    ];
  });
