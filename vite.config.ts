import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      ignored: ["**/.impeccable/**", "**/output/**", "**/assets/plates/**"],
    },
  },
  build: {
    rollupOptions: {
      output: { manualChunks: { three: ["three"], motion: ["motion/react"] } },
    },
  },
});
