import { useCallback, useEffect, useRef, useState } from "react";
import { getStatistics } from "@/services/admin.service";

// Load admin statistics with loading/error/retry and a stale-request guard.
const useAdminStatistics = () => {
  const [statistics, setStatistics] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestRef = useRef(0);

  const reload = useCallback(async () => {
    const requestId = ++requestRef.current;
    setIsLoading(true);
    setError(null);
    try {
      const data = await getStatistics();
      if (requestRef.current === requestId) setStatistics(data);
    } catch (err) {
      if (requestRef.current === requestId) setError(err);
    } finally {
      if (requestRef.current === requestId) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
    return () => {
      requestRef.current += 1;
    };
  }, [reload]);

  return { statistics, isLoading, error, reload };
};

export default useAdminStatistics;
