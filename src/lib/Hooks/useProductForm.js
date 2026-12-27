import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import useCategories from "./useCategories";
import { getProduct } from "@/services/catalog.service";
import { createProduct, updateProduct } from "@/services/admin.service";
import { findCategoryNode, findCategoryPath } from "@/lib/categoryTree";
import { buildProductFormData, objectToPairs, slugify } from "@/lib/productForm";
import { normalizeDigits } from "@/lib/digits";
import { productFormSchema } from "@/Validators/admin";
import { validateFields } from "@/Validators";

const EMPTY_VALUES = {
  name: "",
  slug: "",
  description: "",
  price: "",
  stock: "",
  discount: "0",
  seller: null,
  categoryPath: [],
  filterValues: {},
  customPairs: [{ key: "", value: "" }],
  images: [],
};

// Product create/edit form state, validation, and submit.
const useProductForm = (productId = null) => {
  const isEdit = Boolean(productId);
  const navigate = useNavigate();
  const { categories, isLoading: categoriesLoading, error: categoriesError, reload: reloadCategories } =
    useCategories();
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [otherSellers, setOtherSellers] = useState([]);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Prefill the form from the existing product in edit mode.
  useEffect(() => {
    if (!isEdit) return undefined;
    let cancelled = false;
    (async () => {
      setIsLoading(true);
      setLoadError(null);
      try {
        const product = await getProduct(productId);
        if (cancelled || !product) return;
        const [firstSeller, ...rest] = product.sellers;
        setOtherSellers(rest);
        setValues({
          name: product.name,
          slug: product.slug,
          description: product.description,
          price: firstSeller ? String(firstSeller.price) : "",
          stock: firstSeller ? String(firstSeller.stock) : "",
          discount: String(product.discount || 0),
          seller: firstSeller?.sellerId
            ? { value: firstSeller.sellerId, label: firstSeller.sellerName }
            : null,
          categoryPath: [],
          filterValues: product.filterValues || {},
          customPairs: objectToPairs(product.customFields).length
            ? objectToPairs(product.customFields)
            : [{ key: "", value: "" }],
          images: (product.gallery || []).map((url) => ({ existingUrl: url, preview: url })),
          subCategoryId: product.subCategoryId,
        });
      } catch (err) {
        if (!cancelled) setLoadError(err);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isEdit, productId]);

  // Resolve the cascade path once both product and category tree are ready.
  useEffect(() => {
    if (!isEdit || !values.subCategoryId || values.categoryPath.length || !categories.length) return;
    const path = findCategoryPath(categories, values.subCategoryId);
    if (path.length) setValues((current) => ({ ...current, categoryPath: path }));
  }, [isEdit, values.subCategoryId, values.categoryPath.length, categories]);

  const leafCategory = useMemo(
    () => (values.categoryPath.length === 3 ? findCategoryNode(categories, values.categoryPath[2]) : null),
    [categories, values.categoryPath],
  );
  const leafFilters = leafCategory?.filters || [];

  const setField = useCallback(
    (field, value) => {
      setValues((current) => {
        const next = { ...current, [field]: value };
        // Slug follows the name until the admin edits it manually.
        if (field === "name" && !slugTouched) next.slug = slugify(value);
        return next;
      });
      if (field === "slug") setSlugTouched(true);
      setErrors((current) => ({ ...current, [field]: undefined }));
    },
    [slugTouched],
  );

  const setCategoryPath = useCallback((path) => {
    setValues((current) => ({ ...current, categoryPath: path, filterValues: {} }));
    setErrors((current) => ({ ...current, subCategory: undefined }));
  }, []);

  const setFilterValue = useCallback((slug, value) => {
    setValues((current) => ({
      ...current,
      filterValues: { ...current.filterValues, [slug]: value },
    }));
  }, []);

  // Validate, build multipart payload, and create/update via the API.
  const submit = useCallback(async () => {
    const candidate = {
      name: values.name,
      slug: values.slug,
      description: values.description,
      subCategory: values.categoryPath.length === 3 ? values.categoryPath[2] : "",
      sellerId: values.seller?.value || "",
      price: normalizeDigits(values.price),
      stock: normalizeDigits(values.stock),
      discount: normalizeDigits(values.discount || "0"),
    };
    const { success, data, errors: fieldErrors } = validateFields(productFormSchema, candidate);
    const nextErrors = { ...fieldErrors };
    // Required leaf filters must have a value before submit.
    for (const filter of leafFilters) {
      if (filter.required && !String(values.filterValues[filter.slug] || "").trim()) {
        nextErrors[`filter-${filter.slug}`] = `«${filter.name}» الزامی است`;
      }
    }
    if (!isEdit && values.images.length === 0) {
      nextErrors.images = "حداقل یک تصویر برای محصول انتخاب کنید";
    }
    setErrors(nextErrors);
    if (!success || Object.keys(nextErrors).length) {
      toast.error("فرم را بررسی کنید؛ چند فیلد نیاز به اصلاح دارد");
      return false;
    }

    // First seller is edited here; other sellers are preserved as-is.
    const sellers = [
      { id: data.sellerId, price: data.price, stock: data.stock },
      ...otherSellers.map((seller) => ({ id: seller.sellerId, price: seller.price, stock: seller.stock })),
    ];
    const formData = buildProductFormData(
      { ...values, ...data, subCategory: data.subCategory, sellers },
      { isEdit },
    );

    setIsSubmitting(true);
    const toastId = toast.loading(isEdit ? "در حال ذخیره تغییرات…" : "در حال ثبت محصول…");
    try {
      if (isEdit) await updateProduct(productId, formData);
      else await createProduct(formData);
      toast.success(isEdit ? "تغییرات محصول ذخیره شد" : "محصول جدید ثبت شد", { id: toastId });
      navigate("/admin/products");
      return true;
    } catch (err) {
      toast.error(err?.message || "ثبت محصول انجام نشد", { id: toastId });
      return false;
    } finally {
      if (mountedRef.current) setIsSubmitting(false);
    }
  }, [values, leafFilters, isEdit, otherSellers, productId, navigate]);

  return {
    isEdit,
    values,
    errors,
    isLoading,
    loadError,
    isSubmitting,
    categories,
    categoriesLoading,
    categoriesError,
    reloadCategories,
    leafFilters,
    otherSellersCount: otherSellers.length,
    setField,
    setCategoryPath,
    setFilterValue,
    submit,
  };
};

export default useProductForm;
