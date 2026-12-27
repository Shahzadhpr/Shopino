import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import path from "node:path";

// GitHub Pages serves the repo under /Shopino/; local dev stays at /.
// The deploy workflow sets GITHUB_PAGES=true (or override with VITE_BASE).
const base =
  process.env.VITE_BASE || (process.env.GITHUB_PAGES ? "/Shopino/" : "/");

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve("./src"),
    },
  },
});
