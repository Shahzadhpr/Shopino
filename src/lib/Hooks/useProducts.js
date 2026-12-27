import { useCallback, useEffect, useRef, useState } from "react";
import { getProducts } from "@/services/catalog.service";

// Load products for the given query params with loading/error/retry state.
const useProducts = (params = {}, { enabled = true } = {}) => {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const paramsKey = JSON.stringify(params);
  const requestRef = useRef(0);

  const reload = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }
    const requestId = ++requestRef.current;
    setIsLoading(true);
    setError(null);
    try {
      const result = await getProducts(JSON.parse(paramsKey));
      if (requestRef.current !== requestId) return;
      setProducts(result.products);
      setPagination(result.pagination);
    } catch (err) {
      if (requestRef.current === requestId) setError(err);
    } finally {
      if (requestRef.current === requestId) setIsLoading(false);
    }
  }, [paramsKey, enabled]);

  useEffect(() => {
    reload();
    return () => {
      requestRef.current += 1;
    };
  }, [reload]);

  return { products, pagination, isLoading, error, reload };
};

export default useProducts;
