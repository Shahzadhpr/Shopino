import { useCallback, useEffect, useRef, useState } from "react";
import { getCategories } from "@/services/catalog.service";

// Load the category tree once; a cleanup flag prevents setState after unmount.
const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const requestRef = useRef(0);

  const reload = useCallback(async () => {
    const requestId = ++requestRef.current;
    setIsLoading(true);
    setError(null);
    try {
      const data = await getCategories();
      if (requestRef.current === requestId) setCategories(data);
    } catch (err) {
      if (requestRef.current === requestId) setError(err);
    } finally {
      if (requestRef.current === requestId) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getCategories();
        if (!cancelled) setCategories(data);
      } catch (err) {
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { categories, isLoading, error, reload };
};

export default useCategories;
