import { Suspense, lazy } from "react";
import { createBrowserRouter } from "react-router";

import AppLayout from "@/Components/Layouts/AppLayout.jsx";
import AuthLayout from "@/Components/Layouts/AuthLayout.jsx";
import Loading from "@/Components/Common/Loading.jsx";

// Lazy pages keep the initial bundle small via route code-splitting.
const HomePage = lazy(() => import("@/Pages/HomePage.jsx"));
const AboutUSPage = lazy(() => import("@/Pages/AboutUS.jsx"));
const BlogPage = lazy(() => import("@/Pages/Blog.jsx"));
const CartPage = lazy(() => import("@/Pages/Cart.jsx"));
const ContactUSPage = lazy(() => import("@/Pages/ContactUS.jsx"));
const ProductPage = lazy(() => import("@/Pages/Product.jsx"));
const AuthPage = lazy(() => import("@/Pages/Auth.jsx"));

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
      { path: "product/:productID", element: withSuspense(<ProductPage />) },
      { path: "blog/:blogID", element: withSuspense(<BlogPage />) },
      {
        path: "auth",
        element: <AuthLayout />,
        children: [{ index: true, element: withSuspense(<AuthPage />) }],
      },
    ],
  },
]);

export default router;
