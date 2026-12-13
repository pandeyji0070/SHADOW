import { defineConfig } from "vite";

const base = process.env.GITHUB_ACTIONS === "true" ? "/SHADOW/" : "/";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    proxy: {
      "/health": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true,
      },
      "/api": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true,
      },
    },
  },
});
