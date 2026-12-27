import { Suspense, lazy } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthContext } from "@/Context/useAuthContext";
import { getUserRole } from "@/lib/roles";
import { isAdminPreviewEnabled } from "@/lib/adminPreview";
import Loading from "./Loading";
// Lazy so the 403 page stays out of the main chunk.
const ForbiddenPage = lazy(() => import("@/Pages/Forbidden.jsx"));

// Re-exported for existing imports; the logic lives in lib/roles.
export { getUserRole };

// Guard routes: guests go to login (with safe return path), wrong role sees 403.
const RouteProtection = ({ roles = null, children }) => {
  const { user, isLoading } = useAuthContext();
  const location = useLocation();

  if (isLoading) return <Loading />;
  if (!user) {
    const redirect = encodeURIComponent(`${location.pathname}${location.search}`);
    return <Navigate to={`/auth?redirect=${redirect}`} replace />;
  }
  // Dev-only preview lets a logged-in user view admin UI; APIs still enforce the role.
  const isPreview = roles?.includes("admin") && isAdminPreviewEnabled();
  if (roles && !roles.includes(getUserRole(user)) && !isPreview) {
    return (
      <Suspense fallback={<Loading />}>
        <ForbiddenPage />
      </Suspense>
    );
  }
  return children ?? <Outlet />;
};

export default RouteProtection;
