export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxt/ui'],
  ui: {
    primary: 'emerald'
  },
  app: {
    head: {
      title: 'Nuxt Todo',
      meta: [
        { name: 'description', content: 'Simple todo list built with Nuxt and Nuxt UI components.' }
      ]
    }
  }
})
