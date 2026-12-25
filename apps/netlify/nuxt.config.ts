import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
    ssr: {
      noExternal: [],
    },
  },
  modules: ["@nuxt/ui"],
  runtimeConfig: {},
  nitro: {
    routeRules: {},
    externals: {
      inline: [],
    },
  },

  build: {
    transpile: [],
  },
});
