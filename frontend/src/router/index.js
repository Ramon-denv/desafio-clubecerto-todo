import { createRouter, createWebHistory } from 'vue-router'
import TodoPage from '@/pages/TodoPage.vue'

const routes = [
  { path: '/', name: 'Home', component: TodoPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router