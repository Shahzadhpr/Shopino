import { useCallback, useEffect, useRef, useState } from "react";
import { getProduct, getProducts } from "@/services/catalog.service";

// Load one product plus related items from its sub-category (latest as fallback).
const useProduct = (productId) => {
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestRef = useRef(0);

  const reload = useCallback(async () => {
    if (!productId) return;
    const requestId = ++requestRef.current;
    setIsLoading(true);
    setError(null);
    try {
      const detail = await getProduct(productId);
      if (requestRef.current !== requestId) return;
      if (!detail?.id) throw new Error("محصول یافت نشد");
      setProduct(detail);
      // Related products share the sub-category; never block the page on them.
      try {
        const params = detail.subCategoryId
          ? { subCategory: detail.subCategoryId, limit: 10, page: 1 }
          : { limit: 10, page: 1 };
        const { products } = await getProducts(params);
        if (requestRef.current === requestId) {
          setRelated(products.filter((item) => item.id !== detail.id).slice(0, 10));
        }
      } catch {
        if (requestRef.current === requestId) setRelated([]);
      }
    } catch (err) {
      if (requestRef.current === requestId) setError(err);
    } finally {
      if (requestRef.current === requestId) setIsLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    reload();
    return () => {
      requestRef.current += 1;
    };
  }, [reload]);

  return { product, related, isLoading, error, reload };
};

export default useProduct;
