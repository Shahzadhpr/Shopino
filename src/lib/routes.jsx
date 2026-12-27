import { Suspense, lazy } from "react";
import { createBrowserRouter } from "react-router";

import AppLayout from "@/Components/Layouts/AppLayout.jsx";
import AuthLayout from "@/Components/Layouts/AuthLayout.jsx";
import Loading from "@/Components/Common/Loading.jsx";
import RouteProtection from "@/Components/Common/RouteProtection.jsx";

// Lazy pages keep the initial bundle small via route code-splitting.
const HomePage = lazy(() => import("@/Pages/HomePage.jsx"));
const AboutUSPage = lazy(() => import("@/Pages/AboutUS.jsx"));
const BlogPage = lazy(() => import("@/Pages/Blog.jsx"));
const BlogListPage = lazy(() => import("@/Pages/BlogList.jsx"));
const CartPage = lazy(() => import("@/Pages/Cart.jsx"));
const ContactUSPage = lazy(() => import("@/Pages/ContactUS.jsx"));
const ProductPage = lazy(() => import("@/Pages/Product.jsx"));
const ProductsPage = lazy(() => import("@/Pages/Products.jsx"));
const AuthPage = lazy(() => import("@/Pages/Auth.jsx"));
const AdminLayout = lazy(() => import("@/Pages/Admin.jsx"));
const AdminOverviewPage = lazy(() => import("@/Pages/AdminOverview.jsx"));
const AdminProductsPage = lazy(() => import("@/Pages/AdminProducts.jsx"));
const AdminProductFormPage = lazy(() => import("@/Pages/AdminProductForm.jsx"));
const AdminCategoriesPage = lazy(() => import("@/Pages/AdminCategories.jsx"));
const AdminUsersPage = lazy(() => import("@/Pages/Users.jsx"));
const ForbiddenPage = lazy(() => import("@/Pages/Forbidden.jsx"));
const NotFoundPage = lazy(() => import("@/Pages/NotFound.jsx"));

// Wrap a lazy page with the shared loading fallback.
const withSuspense = (element) => <Suspense fallback={<Loading />}>{element}</Suspense>;

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: "about-us", element: withSuspense(<AboutUSPage />) },
      { path: "contact-us", element: withSuspense(<ContactUSPage />) },
      { path: "cart", element: withSuspense(<CartPage />) },
      { path: "products", element: withSuspense(<ProductsPage />) },
      { path: "product/:productID", element: withSuspense(<ProductPage />) },
      { path: "blog", element: withSuspense(<BlogListPage />) },
      { path: "blog/:blogID", element: withSuspense(<BlogPage />) },
      { path: "403", element: withSuspense(<ForbiddenPage />) },
      { path: "*", element: withSuspense(<NotFoundPage />) },
    ],
  },
  {
    // Admin shell stands alone; only an admin session may enter.
    path: "/admin",
    element: <RouteProtection roles={["admin"]}>{withSuspense(<AdminLayout />)}</RouteProtection>,
    children: [
      { index: true, element: withSuspense(<AdminOverviewPage />) },
      { path: "products", element: withSuspense(<AdminProductsPage />) },
      { path: "products/new", element: withSuspense(<AdminProductFormPage />) },
      { path: "products/:productId/edit", element: withSuspense(<AdminProductFormPage />) },
      { path: "categories", element: withSuspense(<AdminCategoriesPage />) },
      { path: "users", element: withSuspense(<AdminUsersPage />) },
      { path: "*", element: withSuspense(<NotFoundPage />) },
    ],
  },
  {
    // Auth stands alone (no storefront header/footer).
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { index: true, element: withSuspense(<AuthPage mode="login" />) },
      { path: "register", element: withSuspense(<AuthPage mode="register" />) },
    ],
  },
]);

export default router;
