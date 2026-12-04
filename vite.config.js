import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// User site (chinyeep123.github.io) is served from the domain root.
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    outDir: "build", // keep the folder gh-pages deploys
  },
  server: {
    port: 3000,
    open: true,
  },
});
