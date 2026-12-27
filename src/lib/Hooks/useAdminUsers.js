import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { banUser, getUsers } from "@/services/admin.service";

// Paginated admin users list plus ban handling (no unban in the API).
const useAdminUsers = (page, limit = 10) => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [banTarget, setBanTarget] = useState(null);
  const [isBanning, setIsBanning] = useState(false);
  const requestRef = useRef(0);

  const reload = useCallback(async () => {
    const requestId = ++requestRef.current;
    setIsLoading(true);
    setError(null);
    try {
      const result = await getUsers({ page, limit });
      if (requestRef.current !== requestId) return;
      setUsers(result.users);
      setPagination(result.pagination);
    } catch (err) {
      if (requestRef.current === requestId) setError(err);
    } finally {
      if (requestRef.current === requestId) setIsLoading(false);
    }
  }, [page, limit]);

  useEffect(() => {
    reload();
    return () => {
      requestRef.current += 1;
    };
  }, [reload]);

  // Ban after confirmation; the row is marked banned locally on success.
  const confirmBan = useCallback(async () => {
    if (!banTarget) return;
    setIsBanning(true);
    const toastId = toast.loading("در حال مسدود کردن کاربر…");
    try {
      await banUser(banTarget.id);
      toast.success("کاربر مسدود شد", { id: toastId });
      setUsers((current) =>
        current.map((user) => (user.id === banTarget.id ? { ...user, isBanned: true } : user)),
      );
      setBanTarget(null);
    } catch (err) {
      toast.error(err?.message || "مسدود کردن کاربر انجام نشد", { id: toastId });
    } finally {
      setIsBanning(false);
    }
  }, [banTarget]);

  return {
    users,
    pagination,
    isLoading,
    error,
    reload,
    banTarget,
    setBanTarget,
    isBanning,
    confirmBan,
  };
};

export default useAdminUsers;
