import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const PAGES_BASE = "/constraction-attendance-front-end/";

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    base: command === "build" ? PAGES_BASE : "/",
    plugins: [react(), tailwindcss()],
    server: {
      port: Number(env.VITE_PORT) || 5173,
      proxy: {
        // ← NEW
        "/api": "http://localhost:5000", // ← NEW
      }, // ← NEW
    },
  };
});
