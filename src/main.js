import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import { createPinia } from 'pinia' 
import { createVuetify } from 'vuetify'
import 'vuetify/styles'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const vuetify = createVuetify({
    components,
    directives,
    theme: {},
})

const app = createApp(App);
app.use(vuetify)
app.use(createPinia())
app.mount('#app')