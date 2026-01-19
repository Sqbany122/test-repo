<template>
  <header class="sticky top-0 z-40 pt-4">
    <div class="max-w-[1392px] mx-auto px-4">
      <div class="bg-white backdrop-blur-md
               rounded-[48px]
               h-[90px] px-6
               flex items-center justify-between gap-6
               border border-primary-200" style="box-shadow: 0px 0px 40px 4px rgba(28, 51, 127, 0.1);">
        <!-- LOGO -->
        <RouterLink to="/" class="flex items-center gap-2 shrink-0">
          <img :src="logo" alt="KartySimusa" class="h-8 w-auto" />
        </RouterLink>

        <!-- NAV LINKS - Desktop -->
        <nav class="hidden lg:flex items-center gap-6 text-body-base text-primary ml-8">
          <RouterLink to="/products" class="hover:text-primary/80 transition-colors">
            Sklep
          </RouterLink>
          <RouterLink to="/promotions" class="hover:text-primary/80 transition-colors">
            Promocje
          </RouterLink>
          <RouterLink to="/faq" class="hover:text-primary/80 transition-colors">
            FAQ
          </RouterLink>
          <RouterLink to="/contact" class="hover:text-primary/80 transition-colors">
            Kontakt
          </RouterLink>
        </nav>

        <!-- RIGHT ACTIONS -->
        <div class="hidden lg:flex items-center gap-8 ml-auto">
          <!-- HELP -->
          <div class="flex items-center gap-2 text-primary">
            <div class="w-6 h-6 rounded-full border-2 border-secondary flex items-center justify-center flex-shrink-0">
              <HelpCircle class="h-4 w-4 text-secondary" />
            </div>
            <div class="leading-tight">
              <div class="text-body-base font-semibold">Masz pytanie?</div>
              <div class="text-body-small font-medium" style="line-height: 120%;">
                Zadzwoń +48 000 000 000
              </div>
            </div>
          </div>

          <!-- CTA -->
          <UButton size="lg" class="h-[46px] px-8 font-medium" variant="solid" color="blue"
            @click="router.push('/products')">
            Dodaduj
          </UButton>

          <div class="flex items-center gap-2">
            <!-- SEARCH -->
            <div class="relative">
              <UButton size="lg" variant="icon" color="ghost" class="px-3 py-3" @click="handleSearch">
                <Search class="size-5" />
              </UButton>
            </div>

            <!-- USER MENU -->
            <div class="relative">
              <UButton size="lg" variant="icon" color="ghost" class="px-3 py-3" @click="handleUserAccount">
                <User class="size-5" />
              </UButton>
            </div>

            <!-- CART -->
            <div class="relative">
              <UButton size="lg" variant="icon" color="ghost" class="px-3 py-3" @click="router.push('/cart')">
                <ShoppingCart class="size-5" />
                <span v-if="cartItemsCount > 0"
                  class="absolute top-0 right-0 bg-secondary text-white font-semibold h-4 min-w-[16px] px-1 rounded-full flex items-center justify-center"
                  style="font-size: 12px; line-height: 130%;">
                  {{ cartItemsCount }}
                </span>
              </UButton>
            </div>
          </div>
        </div>

        <!-- MOBILE MENU BUTTON -->
        <button @click="toggleMobileMenu"
          class="lg:hidden text-2xl text-primary hover:text-primary/80 transition-colors" aria-label="Menu">
          <Menu v-if="!isMobileMenuOpen" class="h-6 w-6" />
          <X v-else class="h-6 w-6" />
        </button>
      </div>
    </div>

    <!-- MOBILE MENU -->
    <Transition name="slide-down">
      <div v-if="isMobileMenuOpen"
        class="lg:hidden fixed inset-x-0 top-24 bg-white/95 backdrop-blur-md shadow-xl mx-4 rounded-3xl overflow-hidden z-30">
        <nav class="p-6 space-y-1">
          <RouterLink to="/products"
            class="block py-3 px-4 text-primary hover:bg-gray-50 rounded-xl transition-colors text-body-base font-medium"
            @click="closeMobileMenu">
            Sklep
          </RouterLink>
          <RouterLink to="/promotions"
            class="block py-3 px-4 text-primary hover:bg-gray-50 rounded-xl transition-colors text-body-base font-medium"
            @click="closeMobileMenu">
            Promocje
          </RouterLink>
          <RouterLink to="/faq"
            class="block py-3 px-4 text-primary hover:bg-gray-50 rounded-xl transition-colors text-body-base font-medium"
            @click="closeMobileMenu">
            FAQ
          </RouterLink>
          <RouterLink to="/contact"
            class="block py-3 px-4 text-primary hover:bg-gray-50 rounded-xl transition-colors text-body-base font-medium"
            @click="closeMobileMenu">
            Kontakt
          </RouterLink>
          <div class="border-t border-gray-200 my-4"></div>
          <div class="px-4 py-3 bg-gray-50 rounded-xl">
            <p class="text-label-extra-small text-gray-500 mb-1">Potrzebujesz pomocy?</p>
            <p class="text-body-small font-medium text-primary">+48 000 000 000</p>
          </div>
        </nav>
      </div>
    </Transition>

    <!-- MOBILE MENU BACKDROP -->
    <Transition name="fade">
      <div v-if="isMobileMenuOpen" @click="closeMobileMenu"
        class="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-20"></div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import logo from '@/assets/images/logo.png'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import {
  HelpCircle,
  Search,
  User,
  ShoppingCart,
  X,
  Menu
} from 'lucide-vue-next'

const cartStore = useCartStore()
const cartItemsCount = computed(() => cartStore.totalItemsCount)
const userStore = useUserStore()
const isAuthenticated = computed(() => userStore.isAuthenticated)

const router = useRouter()

// Mobile Menu
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Close mobile menu on route change
watch(() => router.currentRoute.value.path, () => {
  closeMobileMenu()
})

const handleUserAccount = () => {
  if (isAuthenticated.value) {
    router.push('/account/my-cards')
  } else {
    router.push({ path: '/login', query: { redirect: '/account/my-cards' } })
  }
}
</script>

<style scoped>
/* Transitions */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(-8px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.slide-down-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}

.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
