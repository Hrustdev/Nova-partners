import { createApp } from 'vue'
import App from './App.vue'
import { vReveal } from './directives/vReveal'
import { i18n } from './i18n'
import './assets/styles/main.scss'

const app = createApp(App)
app.use(i18n)
app.directive('reveal', vReveal)
app.mount('#app')
