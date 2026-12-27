import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { Toaster } from "sonner";

import "./styles/index.css";
import router from "./lib/routes.jsx";
import AuthProvider from "./Context/authProvider.jsx";
import CartProvider from "./Context/cartProvider.jsx";

// Toaster lives at the root so every route (including auth) can toast.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Toaster
      position="top-right"
      richColors
      toastOptions={{ style: { fontFamily: "IRANSansX" } }}
    />
    <AuthProvider>
      {/* Cart nests inside auth so login can merge the guest cart. */}
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
);
