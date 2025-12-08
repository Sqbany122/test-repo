import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home
  },
  {
    path: '/quick-topup',
    name: 'quick-topup',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/configurator',
    name: 'configurator',
    component: () => import('@/views/configurator/Configurator.vue')
  },
  {
    path: '/promotions',
    name: 'promotions',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/coverage-map',
    name: 'coverage-map',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/faq',
    name: 'faq',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/Home.vue')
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
