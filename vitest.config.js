import path from "node:path";
import { defineConfig } from "vitest/config";

// Unit tests run in Node; UI flows are covered by headless browser checks.
export default defineConfig({
  resolve: { alias: { "@": path.resolve("./src") } },
  test: { include: ["src/**/*.test.js"] },
});
