import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'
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
    component: () => import('@/views/Configurator.vue')
  },
  {
    path: '/promotions',
    name: 'promotions',
    component: () => import('@/views/Promotions.vue')
  },
  {
    path: '/coverage-map',
    name: 'coverage-map',
    component: () => import('@/views/CoverageMap.vue')
  },
  {
    path: '/faq',
    name: 'faq',
    component: () => import('@/views/Faq.vue')
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/products',
    name: 'products',
    component: () => import('@/views/ProductsCollection.vue')
  },
  {
    path: '/products/:id',
    name: 'product',
    component: () => import('@/views/Product.vue')
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/views/Cart.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/Login.vue')
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('@/views/Checkout.vue')
  },
  {
    path: '/payment',
    name: 'payment',
    component: () => import('@/views/Payment.vue')
  },
  {
    path: '/order-confirmation',
    name: 'order-confirmation',
    component: () => import('@/views/Confirmation.vue')
  },
  {
    path: '/compatibility',
    name: 'compatibility',
    component: () => import('@/views/Compatibility.vue')
  },
  {
    path: '/promotions',
    name: 'promotions',
    component: () => import('@/views/Promotions.vue')
  },
  {
    path: '/reviews',
    name: 'reviews',
    component: () => import('@/views/Reviews.vue')
  },
  {
    path: '/academy',
    name: 'academy',
    component: () => import('@/views/Academy.vue')
  },
  {
    path: '/account',
    name: 'account',
    component: () => import('@/views/Account.vue'),
    meta: {
      requiresAuth: true
    },
    children: [
      {
        path: 'my-cards',
        name: 'my-cards',
        component: () => import('@/views/account/views/MyCards.vue')
      },
      {
        path: 'my-orders',
        name: 'my-orders',
        component: () => import('@/views/account/views/MyOrders.vue')
      },
      {
        path: 'loyalty-program',
        name: 'loyalty-program',
        component: () => import('@/views/account/views/LoyaltyProgram.vue')
      },
      {
        path: 'insurance-policies',
        name: 'insurance-policies',
        component: () => import('@/views/account/views/InsurancePolicy.vue')
      },
      {
        path: 'my-account',
        name: 'my-account',
        component: () => import('@/views/account/views/MyAccount.vue')
      },
      {
        path: 'documents',
        name: 'documents',
        component: () => import('@/views/account/views/MyDocuments.vue')
      },
      {
        path: 'wallet',
        name: 'wallet',
        component: () => import('@/views/account/views/Wallet.vue')
      },
      {
        path: 'issues',
        name: 'issues',
        component: () => import('@/views/account/views/Issues.vue')
      },
      {
        path: 'groups',
        name: 'groups',
        component: () => import('@/views/account/views/Groups.vue')
      },
      {
        path: 'empty-cards',
        name: 'empty-cards',
        component: () => import('@/views/account/views/EmptyCards.vue')
      }
    ]
  }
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

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (to.meta.requiresAuth && !userStore.isAuthenticated) {
    next({
      path: '/login',
      query: { redirect: to.fullPath }
    })
  } else {
    next()
  }
})

export default router
