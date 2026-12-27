import { useCallback, useReducer, useRef, useState } from "react";
import { toast } from "sonner";
import {
  createCategory,
  createSubCategory,
  updateCategory,
  updateSubCategory,
} from "@/services/admin.service";
import { buildCategoryFormData, buildSubCategoryPayload } from "@/lib/categoryForm";
import { filtersReducer, filtersToRows, validateFilterRows } from "@/lib/filtersReducer";
import { slugify, validateImageFiles } from "@/lib/productForm";
import { categoryFormSchema } from "@/Validators/admin";
import { validateFields } from "@/Validators";

// Category create/edit form: root categories are multipart, subs are JSON.
const useCategoryForm = ({ onSaved } = {}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState(null); // { id, depth, parentId } | null
  const [values, setValues] = useState({ title: "", slug: "", description: "", parentId: "" });
  const [filterRows, dispatchFilters] = useReducer(filtersReducer, []);
  const [iconFile, setIconFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const slugTouchedRef = useRef(false);

  // Open for create; parentId preselects the parent (empty = root).
  const openCreate = useCallback((parentId = "") => {
    setEditing(null);
    slugTouchedRef.current = false;
    setValues({ title: "", slug: "", description: "", parentId });
    dispatchFilters({ type: "reset", rows: [] });
    setIconFile(null);
    setErrors({});
    setIsOpen(true);
  }, []);

  // Open for edit with the node's current values.
  const openEdit = useCallback((node, depth) => {
    setEditing({ id: node.id, depth, parentId: node.parent || "" });
    slugTouchedRef.current = true;
    setValues({
      title: node.title,
      slug: node.slug,
      description: node.description || "",
      parentId: node.parent || "",
    });
    dispatchFilters({ type: "reset", rows: filtersToRows(node.filters) });
    setIconFile(null);
    setErrors({});
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const setField = useCallback((field, value) => {
    setValues((current) => {
      const next = { ...current, [field]: value };
      if (field === "title" && !slugTouchedRef.current) next.slug = slugify(value);
      return next;
    });
    if (field === "slug") slugTouchedRef.current = true;
    setErrors((current) => ({ ...current, [field]: undefined }));
  }, []);

  // Icon is a single validated image (root categories only).
  const pickIcon = useCallback((file) => {
    if (!file) {
      setIconFile(null);
      return;
    }
    const { valid, errors: fileErrors } = validateImageFiles([file]);
    if (fileErrors.length) {
      setErrors((current) => ({ ...current, icon: fileErrors[0] }));
      setIconFile(null);
      return;
    }
    setErrors((current) => ({ ...current, icon: undefined }));
    setIconFile(valid[0]);
  }, []);

  const isRoot = editing ? editing.depth === 0 : !values.parentId;

  // Validate and send to the matching endpoint for root vs sub.
  const submit = useCallback(async () => {
    const { success, data, errors: fieldErrors } = validateFields(categoryFormSchema, values);
    const nextErrors = { ...fieldErrors };
    const filterError = validateFilterRows(filterRows);
    if (filterError) nextErrors.filters = filterError;
    setErrors(nextErrors);
    if (!success || filterError) {
      toast.error("فرم دسته‌بندی را بررسی کنید");
      return false;
    }

    const payloadValues = { ...values, ...data, filterRows, iconFile };
    setIsSubmitting(true);
    const toastId = toast.loading("در حال ذخیره دسته‌بندی…");
    try {
      if (editing && isRoot) await updateCategory(editing.id, buildCategoryFormData(payloadValues));
      else if (editing) await updateSubCategory(editing.id, buildSubCategoryPayload(payloadValues));
      else if (isRoot) await createCategory(buildCategoryFormData(payloadValues));
      else await createSubCategory(buildSubCategoryPayload(payloadValues));
      toast.success(editing ? "دسته‌بندی ویرایش شد" : "دسته‌بندی جدید ثبت شد", { id: toastId });
      setIsOpen(false);
      await onSaved?.();
      return true;
    } catch (err) {
      toast.error(err?.message || "ذخیره دسته‌بندی انجام نشد", { id: toastId });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [values, filterRows, iconFile, editing, isRoot, onSaved]);

  return {
    isOpen,
    editing,
    isRoot,
    values,
    errors,
    filterRows,
    dispatchFilters,
    iconFile,
    isSubmitting,
    openCreate,
    openEdit,
    close,
    setField,
    pickIcon,
    submit,
  };
};

export default useCategoryForm;
