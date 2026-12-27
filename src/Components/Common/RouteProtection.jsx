import { Suspense, lazy } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthContext } from "@/Context/useAuthContext";
import Loading from "./Loading";
// Lazy so the 403 page stays out of the main chunk.
const ForbiddenPage = lazy(() => import("@/Pages/Forbidden.jsx"));

// Read a normalized role from whatever shape the API returns.
export const getUserRole = (user) => {
  if (!user) return null;
  const raw = user.role ?? user.type ?? (user.isAdmin ? "admin" : "user");
  return String(raw).toLowerCase();
};

// Guard routes: guests go to login (with safe return path), wrong role sees 403.
const RouteProtection = ({ roles = null, children }) => {
  const { user, isLoading } = useAuthContext();
  const location = useLocation();

  if (isLoading) return <Loading />;
  if (!user) {
    const redirect = encodeURIComponent(`${location.pathname}${location.search}`);
    return <Navigate to={`/auth?redirect=${redirect}`} replace />;
  }
  if (roles && !roles.includes(getUserRole(user))) {
    return (
      <Suspense fallback={<Loading />}>
        <ForbiddenPage />
      </Suspense>
    );
  }
  return children ?? <Outlet />;
};

export default RouteProtection;
