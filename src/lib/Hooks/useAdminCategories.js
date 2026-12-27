import { useCallback, useState } from "react";
import { toast } from "sonner";
import useCategories from "./useCategories";
import { deleteCategory, deleteSubCategory } from "@/services/admin.service";

// Category tree for the admin page plus delete handling per level.
const useAdminCategories = () => {
  const { categories, isLoading, error, reload } = useCategories();
  const [deleteTarget, setDeleteTarget] = useState(null); // { node, depth }
  const [isDeleting, setIsDeleting] = useState(false);

  // Roots delete via /v1/category/{id}; subs/leaves via /v1/category/sub/{id}.
  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    const toastId = toast.loading("در حال حذف دسته‌بندی…");
    try {
      if (deleteTarget.depth === 0) await deleteCategory(deleteTarget.node.id);
      else await deleteSubCategory(deleteTarget.node.id);
      toast.success("دسته‌بندی حذف شد", { id: toastId });
      setDeleteTarget(null);
      await reload();
    } catch (err) {
      toast.error(err?.message || "حذف دسته‌بندی انجام نشد", { id: toastId });
    } finally {
      setIsDeleting(false);
    }
  }, [deleteTarget, reload]);

  return {
    categories,
    isLoading,
    error,
    reload,
    deleteTarget,
    setDeleteTarget,
    isDeleting,
    confirmDelete,
  };
};

export default useAdminCategories;
