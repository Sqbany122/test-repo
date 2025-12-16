<template>
  <header class="sticky top-0 z-40 pt-4">
    <div class="max-w-[1392px] mx-auto px-4">
      <div
        class="bg-white backdrop-blur-md
               rounded-[48px]
               h-[90px] px-6
               flex items-center justify-between gap-6
               border border-primary-200"
        style="box-shadow: 0px 0px 40px 4px rgba(28, 51, 127, 0.1);"
      >
        <!-- LOGO -->
        <RouterLink to="/" class="flex items-center gap-2 shrink-0">
          <img :src="logo" alt="KartySimusa" class="h-8 w-auto" />
        </RouterLink>

        <!-- NAV LINKS - Desktop -->
        <nav class="hidden lg:flex items-center gap-6 text-body-base text-primary ml-8">
          <RouterLink
            to="/products"
            class="hover:text-primary/80 transition-colors"
          >
            Sklep
          </RouterLink>
          <RouterLink
            to="/promotions"
            class="hover:text-primary/80 transition-colors"
          >
            Promocje
          </RouterLink>
          <RouterLink
            to="/faq"
            class="hover:text-primary/80 transition-colors"
          >
            FAQ
          </RouterLink>
          <RouterLink
            to="/contact"
            class="hover:text-primary/80 transition-colors"
          >
            Kontakt
          </RouterLink>
        </nav>

        <!-- RIGHT ACTIONS -->
        <div class="hidden lg:flex items-center gap-4 ml-auto">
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
          <button
            class="rounded-[20px] px-8 py-3 bg-primary text-white hover:bg-primary/90 transition-colors font-bold"
            style="font-size: 16px; line-height: 150%; letter-spacing: 1%;"
          >
            Dodaduj
          </button>

          <!-- SEARCH -->
          <div class="relative">
            <button
              @click="toggleSearch"
              class="w-10 h-10 rounded-full flex items-center justify-center text-primary hover:bg-gray-100 transition-all"
              aria-label="Szukaj"
            >
              <Search class="h-5 w-5" />
            </button>

            <!-- Search Dropdown -->
            <Transition name="fade-slide">
              <div
                v-if="isSearchOpen"
                class="absolute top-full right-0 mt-4 w-80 bg-white rounded-2xl shadow-xl border border-gray-200 p-4 z-50"
              >
                <form @submit.prevent="handleSearch" class="input-group">
                  <input
                    ref="searchInput"
                    v-model="searchQuery"
                    type="text"
                    placeholder="Szukaj produktów..."
                    class="input-base input-md flex-1"
                  />
                  <button
                    type="submit"
                    class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Search class="h-4 w-4" />
                  </button>
                </form>
              </div>
            </Transition>
          </div>

          <!-- USER MENU -->
          <div class="relative">
            <button
              @click="toggleUserMenu"
              class="w-10 h-10 rounded-full flex items-center justify-center text-primary hover:bg-gray-100 transition-all relative"
              aria-label="Konto"
            >
              <User class="h-5 w-5" />
              <!-- Tylko czerwona kropka, bez liczby -->
              <span
                v-if="userNotifications > 0"
                class="absolute top-0 right-0
                       bg-secondary
                       h-3 w-3
                       rounded-full"
              >
              </span>
            </button>

            <!-- User Dropdown -->
            <Transition name="fade-slide">
              <div
                v-if="isUserMenuOpen"
                class="absolute top-full right-0 mt-4 w-56 bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden z-50"
              >
                <div class="px-4 py-3 border-b border-gray-200 bg-gray-50">
                  <p class="text-label-extra-small text-gray-500">Witaj ponownie!</p>
                  <p class="text-body-small font-medium text-primary">user@example.com</p>
                </div>
                <ul class="py-2">
                  <li>
                    <RouterLink
                      to="/account"
                      class="block px-4 py-2 text-body-small text-gray-700 hover:bg-gray-50 transition-colors"
                      @click="closeUserMenu"
                    >
                      Moje konto
                    </RouterLink>
                  </li>
                  <li>
                    <RouterLink
                      to="/orders"
                      class="block px-4 py-2 text-body-small text-gray-700 hover:bg-gray-50 transition-colors"
                      @click="closeUserMenu"
                    >
                      Zamówienia
                    </RouterLink>
                  </li>
                  <li>
                    <RouterLink
                      to="/wishlist"
                      class="block px-4 py-2 text-body-small text-gray-700 hover:bg-gray-50 transition-colors"
                      @click="closeUserMenu"
                    >
                      Lista życzeń
                    </RouterLink>
                  </li>
                  <li class="border-t border-gray-200 mt-2 pt-2">
                    <button
                      @click="handleLogout"
                      class="block w-full text-left px-4 py-2 text-body-small text-red-600 hover:bg-red-50 transition-colors"
                    >
                      Wyloguj się
                    </button>
                  </li>
                </ul>
              </div>
            </Transition>
          </div>

          <!-- CART -->
          <div class="relative">
            <button
              @click="toggleCart"
              class="w-10 h-10 rounded-full flex items-center justify-center text-primary hover:bg-gray-100 transition-all relative"
              aria-label="Koszyk"
            >
              <ShoppingCart class="h-5 w-5" />
              <span
                v-if="cartItemsCount > 0"
                class="absolute top-0 right-0
                       bg-secondary text-white font-semibold
                       h-4 min-w-[16px] px-1
                       rounded-full flex items-center justify-center"
                style="font-size: 12px; line-height: 130%;"
              >
                {{ cartItemsCount }}
              </span>
            </button>

            <!-- Cart Dropdown -->
            <Transition name="fade-slide">
              <div
                v-if="isCartOpen"
                class="absolute top-full right-0 mt-4 w-96 bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden z-50"
              >
                <!-- Empty Cart -->
                <div v-if="cartItems.length === 0" class="p-8 text-center">
                  <ShoppingCart class="h-12 w-12 mx-auto text-gray-300 mb-3" />
                  <p class="text-gray-600 text-body-small">Twój koszyk jest pusty</p>
                </div>

                <!-- Cart Items -->
                <div v-else>
                  <div class="max-h-80 overflow-y-auto p-4 space-y-4">
                    <div
                      v-for="item in cartItems"
                      :key="item.id"
                      class="flex gap-3 items-start"
                    >
                      <img
                        :src="item.image"
                        :alt="item.name"
                        class="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                      />
                      <div class="flex-1 min-w-0">
                        <h4 class="text-body-small font-medium text-gray-900 truncate">
                          {{ item.name }}
                        </h4>
                        <p class="text-label-extra-small text-gray-500 mt-1">
                          Ilość: {{ item.quantity }}
                        </p>
                        <p class="text-body-small font-semibold text-primary mt-1">
                          {{ formatPrice(item.price * item.quantity) }}
                        </p>
                      </div>
                      <button
                        @click="removeFromCart(item.id)"
                        class="text-red-500 hover:text-red-700 transition-colors"
                        aria-label="Usuń"
                      >
                        <X class="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <!-- Cart Summary -->
                  <div class="border-t border-gray-200 bg-gray-50 p-4 space-y-3">
                    <div class="flex justify-between items-center text-body-small">
                      <span class="text-gray-600">Suma częściowa:</span>
                      <span class="font-medium">{{ formatPrice(subtotal) }}</span>
                    </div>
                    <div class="flex justify-between items-center text-body-small">
                      <span class="text-gray-600">Dostawa:</span>
                      <span class="font-medium">{{ formatPrice(shipping) }}</span>
                    </div>
                    <div class="flex justify-between items-center text-body-base font-bold border-t border-gray-300 pt-3">
                      <span>Razem:</span>
                      <span class="text-primary">{{ formatPrice(total) }}</span>
                    </div>
                    <button
                      @click="goToCheckout"
                      class="w-full mt-3 bg-primary text-white hover:bg-primary/90 transition-colors rounded-full py-3 font-medium"
                    >
                      Przejdź do kasy
                    </button>
                  </div>
                </div>
              </div>
            </Transition>
          </div>
        </div>

        <!-- MOBILE MENU BUTTON -->
        <button
          @click="toggleMobileMenu"
          class="lg:hidden text-2xl text-primary hover:text-primary/80 transition-colors"
          aria-label="Menu"
        >
          <Menu v-if="!isMobileMenuOpen" class="h-6 w-6" />
          <X v-else class="h-6 w-6" />
        </button>
      </div>
    </div>

    <!-- MOBILE MENU -->
    <Transition name="slide-down">
      <div
        v-if="isMobileMenuOpen"
        class="lg:hidden fixed inset-x-0 top-24 bg-white/95 backdrop-blur-md shadow-xl mx-4 rounded-3xl overflow-hidden z-30"
      >
        <nav class="p-6 space-y-1">
          <RouterLink
            to="/products"
            class="block py-3 px-4 text-primary hover:bg-gray-50 rounded-xl transition-colors text-body-base font-medium"
            @click="closeMobileMenu"
          >
            Sklep
          </RouterLink>
          <RouterLink
            to="/promotions"
            class="block py-3 px-4 text-primary hover:bg-gray-50 rounded-xl transition-colors text-body-base font-medium"
            @click="closeMobileMenu"
          >
            Promocje
          </RouterLink>
          <RouterLink
            to="/faq"
            class="block py-3 px-4 text-primary hover:bg-gray-50 rounded-xl transition-colors text-body-base font-medium"
            @click="closeMobileMenu"
          >
            FAQ
          </RouterLink>
          <RouterLink
            to="/contact"
            class="block py-3 px-4 text-primary hover:bg-gray-50 rounded-xl transition-colors text-body-base font-medium"
            @click="closeMobileMenu"
          >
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
      <div
        v-if="isMobileMenuOpen"
        @click="closeMobileMenu"
        class="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-20"
      ></div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import logo from '@/assets/images/logo.png'
import {
  HelpCircle,
  Search,
  User,
  ShoppingCart,
  X,
  Menu
} from 'lucide-vue-next'

const router = useRouter()

// Search
const isSearchOpen = ref(false)
const searchQuery = ref('')
const searchInput = ref(null)

const toggleSearch = () => {
  isSearchOpen.value = !isSearchOpen.value
  if (isSearchOpen.value) {
    isUserMenuOpen.value = false
    isCartOpen.value = false
    nextTick(() => {
      searchInput.value?.focus()
    })
  }
}

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ path: '/search', query: { q: searchQuery.value } })
    isSearchOpen.value = false
    searchQuery.value = ''
  }
}

// User Menu
const isUserMenuOpen = ref(false)
const userNotifications = ref(2) // Mock notifications count

const toggleUserMenu = () => {
  isUserMenuOpen.value = !isUserMenuOpen.value
  if (isUserMenuOpen.value) {
    isSearchOpen.value = false
    isCartOpen.value = false
  }
}

const closeUserMenu = () => {
  isUserMenuOpen.value = false
}

const handleLogout = () => {
  console.log('Logging out...')
  closeUserMenu()
}

// Cart
const isCartOpen = ref(false)

// Mock cart data
const cartItems = ref([
  {
    id: 1,
    name: 'Karta SIM Orange Flex',
    price: 29.99,
    quantity: 2,
    image: 'https://via.placeholder.com/80'
  },
  {
    id: 2,
    name: 'Karta SIM T-Mobile',
    price: 39.99,
    quantity: 1,
    image: 'https://via.placeholder.com/80'
  }
])

const cartItemsCount = computed(() => {
  return cartItems.value.reduce((total, item) => total + item.quantity, 0)
})

const subtotal = computed(() => {
  return cartItems.value.reduce((total, item) => total + (item.price * item.quantity), 0)
})

const shipping = computed(() => {
  return subtotal.value > 100 ? 0 : 15
})

const total = computed(() => {
  return subtotal.value + shipping.value
})

const toggleCart = () => {
  isCartOpen.value = !isCartOpen.value
  if (isCartOpen.value) {
    isSearchOpen.value = false
    isUserMenuOpen.value = false
  }
}

const removeFromCart = (itemId) => {
  cartItems.value = cartItems.value.filter(item => item.id !== itemId)
}

const formatPrice = (price) => {
  return `${price.toFixed(2)} zł`
}

const goToCheckout = () => {
  router.push('/checkout')
  isCartOpen.value = false
}

// Mobile Menu
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Close dropdowns when clicking outside
const handleClickOutside = (event) => {
  const target = event.target
  if (!target.closest('.relative')) {
    isSearchOpen.value = false
    isUserMenuOpen.value = false
    isCartOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

// Close mobile menu on route change
watch(() => router.currentRoute.value.path, () => {
  closeMobileMenu()
})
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
