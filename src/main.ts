import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/global.css'

import router from './router'
import Stocks from './modules/stocks/pages/Stocks.vue'

const app = createApp(Stocks)

app.use(createPinia())
app.use(router)

app.mount('#app')
