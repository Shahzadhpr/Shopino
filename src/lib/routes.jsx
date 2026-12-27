import { Suspense, lazy } from "react";
import { Navigate, createBrowserRouter } from "react-router";

import AppLayout from "@/Components/Layouts/AppLayout.jsx";
import AuthLayout from "@/Components/Layouts/AuthLayout.jsx";
import Loading from "@/Components/Common/Loading.jsx";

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
const PanelShell = lazy(() => import("@/Components/Templates/Panels/PanelShell.jsx"));
const SellerRegisterPage = lazy(() =>
  import("@/Pages/panels/SellerPanel.jsx").then((m) => ({ default: m.SellerRegister })),
);
const ForbiddenPage = lazy(() => import("@/Pages/Forbidden.jsx"));
const NotFoundPage = lazy(() => import("@/Pages/NotFound.jsx"));
const PrivacyPage = lazy(() => import("@/Pages/Legal.jsx").then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import("@/Pages/Legal.jsx").then((m) => ({ default: m.TermsPage })));

// Admin panel pages share one lazy chunk.
const adminPage = (name) =>
  lazy(() => import("@/Pages/panels/AdminPanel.jsx").then((m) => ({ default: m[name] })));
const AdminOverviewPage = adminPage("AdminOverview");
const AdminProductsPage = adminPage("AdminProducts");
const AdminCategoriesPage = adminPage("AdminCategories");
const AdminSellersPage = adminPage("AdminSellers");
const AdminUsersPage = adminPage("AdminUsers");
const AdminOrdersPage = adminPage("AdminOrders");
const AdminArticlesPage = adminPage("AdminArticles");

// Seller panel pages share one lazy chunk.
const sellerPage = (name) =>
  lazy(() => import("@/Pages/panels/SellerPanel.jsx").then((m) => ({ default: m[name] })));
const SellerDashboardPage = sellerPage("SellerDashboard");
const SellerProductsPage = sellerPage("SellerProducts");
const SellerOrdersPage = sellerPage("SellerOrders");
const SellerSalesPage = sellerPage("SellerSales");
const SellerWalletPage = sellerPage("SellerWallet");

// Buyer account pages share one lazy chunk.
const accountPage = (name) =>
  lazy(() => import("@/Pages/panels/AccountPanel.jsx").then((m) => ({ default: m[name] })));
const AccountHomePage = accountPage("AccountHome");
const AccountOrdersPage = accountPage("AccountOrders");
const AccountFavoritesPage = accountPage("AccountFavorites");
const AccountAddressesPage = accountPage("AccountAddresses");

// Support tickets share one lazy chunk across the three panels.
const ticketPage = (name) =>
  lazy(() => import("@/Pages/panels/Tickets.jsx").then((m) => ({ default: m[name] })));
const AdminTicketsPage = ticketPage("AdminTickets");
const SellerTicketsPage = ticketPage("SellerTickets");
const AccountTicketsPage = ticketPage("AccountTickets");

// Wrap a lazy page with the shared loading fallback.
const withSuspense = (element) => <Suspense fallback={<Loading />}>{element}</Suspense>;

// Demo panels stand alone (no storefront header/footer). They run on
// fictional sample data with a clearly-labeled role switcher, so no login
// gates them; a real backend would enforce roles server-side per panel.
const panelRoutes = (path, role, children) => ({
  path,
  element: withSuspense(<PanelShell role={role} />),
  children: [...children, { path: "*", element: withSuspense(<NotFoundPage />) }],
});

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
      { path: "privacy", element: withSuspense(<PrivacyPage />) },
      { path: "terms", element: withSuspense(<TermsPage />) },
      { path: "403", element: withSuspense(<ForbiddenPage />) },
      { path: "*", element: withSuspense(<NotFoundPage />) },
    ],
  },
  panelRoutes("/admin", "admin", [
    { index: true, element: withSuspense(<AdminOverviewPage />) },
    { path: "products", element: withSuspense(<AdminProductsPage />) },
    // Legacy product-form URLs land on the demo products table.
    { path: "products/new", element: <Navigate to="/admin/products" replace /> },
    { path: "products/:productId/edit", element: <Navigate to="/admin/products" replace /> },
    { path: "categories", element: withSuspense(<AdminCategoriesPage />) },
    { path: "sellers", element: withSuspense(<AdminSellersPage />) },
    { path: "users", element: withSuspense(<AdminUsersPage />) },
    { path: "orders", element: withSuspense(<AdminOrdersPage />) },
    { path: "articles", element: withSuspense(<AdminArticlesPage />) },
    { path: "tickets", element: withSuspense(<AdminTicketsPage />) },
  ]),
  // Seller onboarding stands alone before the seller panel shell.
  { path: "/seller/register", element: withSuspense(<SellerRegisterPage />) },
  panelRoutes("/seller", "seller", [
    { index: true, element: withSuspense(<SellerDashboardPage />) },
    { path: "products", element: withSuspense(<SellerProductsPage />) },
    { path: "orders", element: withSuspense(<SellerOrdersPage />) },
    { path: "sales", element: withSuspense(<SellerSalesPage />) },
    { path: "wallet", element: withSuspense(<SellerWalletPage />) },
    { path: "tickets", element: withSuspense(<SellerTicketsPage />) },
  ]),
  panelRoutes("/account", "buyer", [
    { index: true, element: withSuspense(<AccountHomePage />) },
    { path: "orders", element: withSuspense(<AccountOrdersPage />) },
    { path: "favorites", element: withSuspense(<AccountFavoritesPage />) },
    { path: "addresses", element: withSuspense(<AccountAddressesPage />) },
    { path: "tickets", element: withSuspense(<AccountTicketsPage />) },
  ]),
  {
    // Auth stands alone (no storefront header/footer).
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { index: true, element: withSuspense(<AuthPage mode="login" />) },
      { path: "register", element: withSuspense(<AuthPage mode="register" />) },
    ],
  },
], {
  // Match the Vite deploy base (/Shopino/ on GitHub Pages, / locally).
  basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/",
});

export default router;
