import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// const PAGES_BASE = "/constraction-attendance-front-end/";

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    // base: command === "build" ? PAGES_BASE : "/",
    base: "/",

    plugins: [
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
        generatedRouteTree: "./src/routeTree.gen.js",
        disableTypes: true,
      }),
      react(),
      tailwindcss(),
    ],

    server: {
      port: Number(env.VITE_PORT) || 5173,
      proxy: {
        "/api": "http://localhost:5000",
      },
    },
  };
});
