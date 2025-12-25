import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { PiniaColada } from '@pinia/colada'
import '@/global.css'

import router from './router'
import Stocks from './modules/stocks/pages/Stocks.vue'

const app = createApp(Stocks)

app.use(createPinia())
app.use(PiniaColada)
app.use(router)

app.mount('#app')
