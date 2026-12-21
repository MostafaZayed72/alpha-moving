import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/color-mode'],

  runtimeConfig: {
    public: {
      siteUrl: 'https://www.alpha-transport-alex.com',
    },
  },

  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
  },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'ar',
        dir: 'rtl',
      },
      title: 'ألفا لنقل الأثاث | نقلة من غير توتر',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'شركة ألفا لنقل الأثاث بالسيوف والإسكندرية وجميع المحافظات - أمان تام على العفش، سرعة في الإنجاز، ونش هيدروليك لجميع الأدوار، وعناية وتغليف بأعلى جودة.',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/images/logo.jpg' },
      ],
    },
  },
})
