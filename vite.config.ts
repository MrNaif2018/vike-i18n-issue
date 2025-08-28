import react from "@vitejs/plugin-react";
import vike from "vike/plugin";
import { defineConfig } from "vite";
import { lingui } from "@lingui/vite-plugin"

export default defineConfig({
  plugins: [
    vike(), 
    react({
      babel: {
        plugins: ["@lingui/babel-plugin-lingui-macro"],
      },
    }),
    lingui(),
  ],
  build: {
    target: "es2022",
  },
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
