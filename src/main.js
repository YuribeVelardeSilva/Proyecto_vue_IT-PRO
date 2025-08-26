/**
 * main.js
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

// Composables
import { createApp } from 'vue'

// Styles
import 'unfonts.css'

// Router 
import router from './router'

// Vuetify from plugins
import vuetify from './plugins/vuetify'

// Estilos globales 
//import './assets/main.css'

const app = createApp(App)

registerPlugins(app)

app.use(router)
app.use(vuetify)

app.mount('#app')
