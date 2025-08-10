import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/image'],
  app: {
    head: {
      htmlAttrs: {
        dir: "rtl",
        lang: "fa"
      },
      bodyAttrs: {
        class: "bg-gray-100 h-[100vh] text-white"
      }
    }
  },
  vite: {
    plugins: [
      tailwindcss()
    ]
  },
  css: [
    "./app/assets/css/main.css"
  ]
})