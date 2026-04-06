import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/graphql": {
        target: "http://pure-veg-circle.ddev.site", // 🔥 your DDEV URL
        changeOrigin: true,
        secure: false,
      },
    },
  },
});