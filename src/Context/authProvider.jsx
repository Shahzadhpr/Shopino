import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as AuthService from "@/services/auth.service";
import AuthContext from "./authContext";

// Holds demo session state; the user record lives in local storage only.
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const mountedRef = useRef(true);

  // Re-read the current demo user; null simply means logged out.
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

  // Clear local state immediately, then end the demo session.
  const logout = useCallback(async () => {
    setUser(null);
    try {
      await AuthService.logout();
    } catch {
      // Session already gone; local state is what matters here.
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    refreshUser();
    return () => {
      mountedRef.current = false;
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
