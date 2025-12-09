import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/quick-topup',
    name: 'quick-topup',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/configurator',
    name: 'configurator',
    component: () => import('@/views/configurator/Configurator.vue')
  },
  {
    path: '/promotions',
    name: 'promotions',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/coverage-map',
    name: 'coverage-map',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/faq',
    name: 'faq',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/products',
    name: 'products',
    component: () => import('@/views/products/ProductsCollection.vue')
  },
  {
    path: '/products/:id',
    name: 'product',
    component: () => import('@/views/products/Product.vue')
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/views/cart/Cart.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/auth/Login.vue')
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('@/views/checkout/Checkout.vue')
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router
