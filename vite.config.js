import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const src = (p) => fileURLToPath(new URL(`./src/${p}`, import.meta.url));

export default defineConfig({
  plugins: [react()],
  // Keep the existing REACT_APP_ variable names working (e.g. the reCAPTCHA
  // key in Netlify) alongside Vite's default VITE_ prefix.
  envPrefix: ["VITE_", "REACT_APP_"],
  resolve: {
    // Replaces jsconfig.json's baseUrl: "src" (imports like "Components/...").
    alias: [
      { find: /^Components\//, replacement: src("Components/") },
      { find: /^data\//, replacement: src("data/") },
    ],
  },
  server: { port: 3000 },
  // Netlify publishes the "build" folder, so keep that name.
  build: { outDir: "build" },
});
