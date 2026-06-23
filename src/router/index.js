import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/home.vue'
import Katalog from '../views/Katalog.vue'
import Kontak from '../views/Kontak.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/katalog', component: Katalog },
  { path: '/kontak', component: Kontak },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router