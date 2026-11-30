import { defineConfig } from "vite";

export default defineConfig({
  base: "/dnd-character-sheet/",
  server: {
    port: 3000,
    strictPort: true,
  },
  esbuild: {
    jsx: "automatic",
  },
});
