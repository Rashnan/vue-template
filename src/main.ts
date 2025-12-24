import { createApp } from 'vue'

// functionality

import { router } from './lib/router'

// vuetify

import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const vuetify = createVuetify({
  components,
  directives,
})

import 'vuetify/dist/vuetify.min.css'

// css

import './style.css'

// main

import App from './App.vue'

createApp(App)
  .use(router)
  .use(vuetify)
  .mount('#app')
