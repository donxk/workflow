export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: {
        lang: 'ru'
      }
    }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt', 'nuxt-auth-utils', '@nuxt/image', '@nuxt/eslint'],
  css: ['~/assets/css/main.css'],
  components: [
    '~/components',
    { path: '~/shared/components', pathPrefix: false },
    { path: '~/features', pattern: '**/components/*.vue', pathPrefix: false }
  ],
  imports: {
    dirs: [
      'shared/composables',
      'shared/utils',
      'features/**/composables',
      'features/**/services'
    ]
  },
    typescript: {
    tsConfig: {
      exclude: ['../**/*.spec.ts']
    },
    serverTsConfig: {
      exclude: ['../**/*.spec.ts']
    }
  }
})
