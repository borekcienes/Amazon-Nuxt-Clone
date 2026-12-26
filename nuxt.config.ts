export default defineNuxtConfig({
  compatibilityDate: '2024-09-01',
  devtools: { enabled: true },

  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss'],

  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true,
    typeCheck: false
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api',
      firebaseApiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || ''
    }
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: { name: 'layout', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'tr' },
      title: 'Amazon.com.tr Klon: Elektronik, Bilgisayar, Kitap, Moda, Ev ve Yaşam',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Eğitim amaçlı Amazon.com.tr e-ticaret ön yüz klonu (Nuxt 3, Vue 3, TypeScript, Pinia, Express, Firebase, Atomic Design).'
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'tr_TR' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },

  // Sayfa bazlı render stratejisi (SSR: 8, SSG/prerender: 6, CSR: 6+)
  routeRules: {
    // SSR (Sunucuda Render — SEO ve dinamik katalog sayfaları)
    '/': { ssr: true },
    '/category/**': { ssr: true },
    '/product/**': { ssr: true },
    '/search': { ssr: true },
    '/brand/**': { ssr: true },
    '/deals': { ssr: true },
    '/bestsellers': { ssr: true },
    '/prime': { ssr: true },
    '/new-releases': { ssr: true },
    '/essentials': { ssr: true },
    '/gift-cards': { ssr: true },
    '/premium-beauty': { ssr: true },
    '/evcil-hayvan': { ssr: true },
    '/video-oyunu': { ssr: true },
    '/customer-service': { prerender: true },
    '/history': { ssr: false },

    // SSG / Statik HTML (prerender — nadiren değişen bilgi sayfaları)
    '/about': { prerender: true },
    '/faq': { prerender: true },
    '/contact': { prerender: true },
    '/privacy': { prerender: true },
    '/returns': { prerender: true },
    '/terms': { prerender: true },

    // CSR (İstemci Taraflı Render — kullanıcıya özel / auth gerektiren sayfalar)
    '/cart': { ssr: false },
    '/checkout': { ssr: false },
    '/order-confirmation': { ssr: false },
    '/account/**': { ssr: false },
    '/auth/**': { ssr: false }
  },

  nitro: {
    prerender: {
      crawlLinks: false,
      routes: ['/about', '/faq', '/contact', '/privacy', '/returns', '/terms']
    }
  },

  tailwindcss: {
    configPath: 'tailwind.config.ts'
  }
})
