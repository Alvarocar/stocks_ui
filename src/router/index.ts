import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
    path: '/',
    name: 'stocks',
    component: () => import('@/modules/stocks/pages/Stocks.vue'),
  }],
})

export default router
