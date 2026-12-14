import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/app/",
  build: {
    outDir: "../ExpensesController/wwwroot/app",
    emptyOutDir: true,
  },
  server: {
    proxy: {
      "/expenses": {
        target: "https://localhost:7098",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
