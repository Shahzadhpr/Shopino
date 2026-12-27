import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { Toaster } from "sonner";

import "./styles/index.css";
import router from "./lib/routes.jsx";

// Toaster lives at the root so every route (including auth) can toast.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Toaster
      position="top-right"
      richColors
      toastOptions={{ style: { fontFamily: "IRANSansX" } }}
    />
    <RouterProvider router={router} />
  </StrictMode>,
);
