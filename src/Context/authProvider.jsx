import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as AuthService from "@/services/auth.service";
import { setUnauthorizedHandler } from "@/services/http";
import AuthContext from "./authContext";

// Holds session state; the token itself stays in the HttpOnly cookie only.
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const mountedRef = useRef(true);

  // Re-read the current user from the API; 401 simply means logged out.
  const refreshUser = useCallback(async () => {
    try {
      const me = await AuthService.getMe();
      if (mountedRef.current) setUser(me ?? null);
      return me ?? null;
    } catch {
      if (mountedRef.current) setUser(null);
      return null;
    } finally {
      if (mountedRef.current) setIsLoading(false);
    }
  }, []);

  // Clear local state immediately, then end the server session.
  const logout = useCallback(async () => {
    setUser(null);
    try {
      await AuthService.logout();
    } catch {
      // Session already gone server-side; local state is what matters here.
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    // Any 401 anywhere drops the stale user without redirect loops.
    setUnauthorizedHandler(() => setUser(null));
    refreshUser();
    return () => {
      mountedRef.current = false;
      setUnauthorizedHandler(null);
    };
  }, [refreshUser]);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      refreshUser,
      logout,
      setUser,
    }),
    [user, isLoading, refreshUser, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
