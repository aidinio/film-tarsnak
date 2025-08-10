import tailwindcss from "@tailwindcss/vite";
import { QueryClient, useQueryClient } from "@tanstack/vue-query";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/image', // "@hebilicious/vue-query-nuxt",
  "@peterbud/nuxt-query", "@pinia/nuxt"],
  imports: {
    dirs: ["stores"]
  },
  app: {
    head: {
      htmlAttrs: {
        dir: "rtl",
        lang: "fa"
      },
    }
  },
  vite: {
    plugins: [
      tailwindcss(),
    ]
  },
  css: [
    "./app/assets/css/main.css"
  ],
  eslint: {
    config: {
      typescript: true,
    }
  }
})