/// <reference types="vitest" />
import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import vuetify from "vite-plugin-vuetify";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    VitePWA({
      injectRegister: "auto",
      registerType: "autoUpdate",
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
      },
      devOptions: {
        enabled: true,
      },
      includeAssets: [
        "favicon.ico",
        "apple-touch-icon.png",
        "safari-pinned-tab.svg",
      ],
      manifest: {
        name: "SakuGwej",
        short_name: "SakuGwej",
        description: "The Financing App",
        theme_color: "#ffffff",
        icons: [
          {
            src: "PWA-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "PWA-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "PWA-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./components/__tests__/setupTests.ts",
    deps: {
      inline: ["vuetify"],
    },
    exclude: ["./components/__tests__/setupTests.ts"],
  },
});
