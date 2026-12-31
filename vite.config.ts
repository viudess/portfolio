import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // O GitHub Pages publica em viudess.github.io/portfolio/
  base: "/portfolio/",
  plugins: [react()],
  test: { environment: "jsdom", include: ["testes/**/*.test.{ts,tsx}"] },
});
