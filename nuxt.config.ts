import { resolve } from 'node:path';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  hooks: {
    'pages:extend'(pages) {
      pages.push({
        name: 'Home',
        path: '/',
        file: resolve('./app/Home.vue')
      }, {
        name: 'About',
        path: '/about',
        file: resolve('./app/About.vue')
      }, {
        name: 'History',
        path: '/history',
        file: resolve('./app/History.vue')
      });
    }
  }
})
