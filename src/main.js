import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './assets/css/main.css'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { createI18n } from 'vue-i18n'
import ui from '@nuxt/ui/vue-plugin'


import App from './App.vue'
import router from './router'

/* import locales */
import pl from './locales/pl.json'
import en from './locales/en.json'

/* create i18n */
const i18n = createI18n({
  locale: 'pl',
  messages: {
    pl: pl,
    en: en
  }
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(VueQueryPlugin)
app.use(i18n)
app.use(ui)
app.mount('#app')
