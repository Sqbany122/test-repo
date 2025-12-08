<template>
  <AnnouncementBar />
  <header class="border-b bg-white sticky top-0 z-50">
    <div class="max-w-screen-xl mx-auto px-4 py-2 md:py-4">
      <div class="flex items-center justify-between gap-2 md:gap-6">
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-2 flex-shrink-0">
          <img src="@/assets/images/logo.png" alt="KartySIMusa.pl" class="h-6 md:h-10 w-auto grayscale brightness-0">
        </router-link>

        <!-- Spacer Left -->
        <div class="flex-1"></div>

        <!-- Desktop Navigation (centered) -->
        <nav class="hidden lg:flex items-center gap-4">
          <router-link to="/quick-topup" class="flex items-center gap-2 text-sm text-foreground transition-colors">
            <Zap class="size-4" />
            {{ $t('menu.quickTopup') }}
          </router-link>

          <router-link to="/promotions" class="flex items-center gap-2 text-sm text-foreground transition-colors">
            <Percent class="size-4" />
            {{ $t('menu.promotions') }}
          </router-link>

          <router-link to="/coverage-map" class="flex items-center gap-2 text-sm text-foreground transition-colors">
            <MapPin class="size-4" />
            {{ $t('menu.coverageMap') }}
          </router-link>

          <router-link to="/faq" class="flex items-center gap-2 text-sm text-foreground transition-colors">
            <CircleHelp class="size-4" />
            {{ $t('menu.faq') }}
          </router-link>

          <router-link to="/contact" class="flex items-center gap-2 text-sm text-foreground transition-colors">
            <Phone class="size-4" />
            {{ $t('menu.contact') }}
          </router-link>
        </nav>

        <!-- Right Side Icons -->
        <div class="flex items-center gap-1 md:gap-3 flex-shrink-0">
          <!-- Search Button -->
          <button @click="toggleSearch"
            class="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] hover:bg-accent hover:text-accent-foreground size-9 rounded-md relative h-8 w-8 md:h-10 md:w-10">
            <Search class="size-4 md:size-5" />
          </button>

          <!-- User Button -->
          <button @click="handleUserIconClick"
            class="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] hover:bg-accent hover:text-accent-foreground size-9 rounded-md relative h-8 w-8 md:h-10 md:w-10">
            <User class="size-4 md:size-5" />
          </button>

          <!-- Cart Button -->
          <router-link to="/cart">
            <button
              class="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] hover:bg-accent hover:text-accent-foreground size-9 rounded-md relative h-8 w-8 md:h-10 md:w-10">
              <ShoppingCart class="size-4 md:size-5" />
              <!-- Cart Badge -->
              <span v-if="cartCount > 0"
                class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                {{ cartCount }}
              </span>
            </button>
          </router-link>

          <!-- Mobile Menu Toggle -->
          <button @click="toggleMobileMenu"
            class="lg:hidden inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] hover:bg-accent hover:text-accent-foreground size-9 rounded-md relative h-8 w-8 md:h-10 md:w-10">
            <MenuIcon v-if="!isMobileMenuOpen" class="size-4 md:size-5" />
            <X v-else class="size-4 md:size-5" />
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <nav v-if="isMobileMenuOpen" class="lg:hidden mt-4 pt-4 border-t space-y-2">
        <router-link to="/quick-topup" class="flex items-center gap-2 text-sm hover:text-primary transition-colors py-2"
          @click="closeMobileMenu">
          <Zap class="size-4" />
          {{ $t('menu.quickTopup') }}
        </router-link>

        <router-link to="/promotions" class="flex items-center gap-2 text-sm hover:text-primary transition-colors py-2"
          @click="closeMobileMenu">
          <Percent class="size-4" />
          {{ $t('menu.promotions') }}
        </router-link>

        <router-link to="/coverage-map"
          class="flex items-center gap-2 text-sm hover:text-primary transition-colors py-2" @click="closeMobileMenu">
          <MapPin class="size-4" />
          {{ $t('menu.coverageMap') }}
        </router-link>

        <router-link to="/faq" class="flex items-center gap-2 text-sm hover:text-primary transition-colors py-2"
          @click="closeMobileMenu">
          <CircleHelp class="size-4" />
          {{ $t('menu.faq') }}
        </router-link>

        <router-link to="/contact" class="flex items-center gap-2 text-sm hover:text-primary transition-colors py-2"
          @click="closeMobileMenu">
          <Phone class="size-4" />
          {{ $t('menu.contact') }}
        </router-link>
      </nav>
    </div>

    <!-- Search Modal/Dropdown -->
    <transition name="fade">
      <div v-if="isSearchOpen" class="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-20"
        @click="closeSearch">
        <div class="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 p-6" @click.stop>
          <div class="flex items-center gap-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="lucide lucide-search size-5 text-gray-400">
              <path d="m21 21-4.34-4.34"></path>
              <circle cx="11" cy="11" r="8"></circle>
            </svg>
            <input v-model="searchQuery" type="search" :placeholder="$t('navbar.search')"
              class="flex-1 outline-none text-lg" @keyup.enter="handleSearch" ref="searchInput">
            <button @click="closeSearch" class="text-gray-400 hover:text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-x size-5">
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- User Dropdown (Only for authenticated users) -->
    <transition name="fade">
      <div v-if="isUserDropdownOpen && isAuthenticated" class="fixed inset-0 z-40" @click="closeUserDropdown">
        <div
          class="absolute top-16 md:top-20 right-4 bg-white rounded-lg shadow-xl border border-gray-200 w-64 overflow-hidden"
          @click.stop>
          <div class="px-4 py-3 bg-gray-50 border-b">
            <p class="text-xs text-gray-500">{{ $t('navbar.welcome') }}</p>
            <p class="text-sm font-medium text-gray-900">{{ user?.name }}</p>
          </div>
          <router-link to="/account" class="block px-4 py-3 text-sm hover:bg-gray-50 transition-colors"
            @click="closeUserDropdown">
            {{ $t('navbar.myAccount') }}
          </router-link>
          <router-link to="/orders" class="block px-4 py-3 text-sm hover:bg-gray-50 transition-colors"
            @click="closeUserDropdown">
            {{ $t('navbar.orders') }}
          </router-link>
          <button @click="handleLogout"
            class="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-gray-50 transition-colors">
            {{ $t('navbar.logout') }}
          </button>
        </div>
      </div>
    </transition>
  </header>

  <!-- Login Modal -->
  <LoginModal v-model:is-open="isLoginModalOpen" @login="handleLogin" @register="handleRegister" />
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import AnnouncementBar from '@/components/layout/AnnouncementBar.vue'
import LoginModal from '@/components/layout/LoginModal.vue'
import { MenuIcon, X, Zap, Percent, MapPin, CircleHelp, Phone, Search, User, ShoppingCart } from 'lucide-vue-next'

const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()

// Refs
const isMobileMenuOpen = ref(false)
const isSearchOpen = ref(false)
const isUserDropdownOpen = ref(false)
const isLoginModalOpen = ref(false)
const searchQuery = ref('')
const searchInput = ref(null)

// Computed
const cartCount = computed(() => cartStore.cartCount)
const user = computed(() => userStore.user)
const isAuthenticated = computed(() => userStore.isAuthenticated)

// Methods
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const toggleSearch = () => {
  isSearchOpen.value = !isSearchOpen.value
}

const closeSearch = () => {
  isSearchOpen.value = false
  searchQuery.value = ''
}

const handleUserIconClick = () => {
  if (isAuthenticated.value) {
    toggleUserDropdown()
  } else {
    openLoginModal()
  }
}

const toggleUserDropdown = () => {
  isUserDropdownOpen.value = !isUserDropdownOpen.value
}

const closeUserDropdown = () => {
  isUserDropdownOpen.value = false
}

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ name: 'search', query: { q: searchQuery.value } })
    closeSearch()
  }
}

const handleLogout = () => {
  userStore.logout()
  closeUserDropdown()
  router.push({ name: 'home' })
}

const openLoginModal = () => {
  isLoginModalOpen.value = true
}

const handleLogin = (credentials) => {
  console.log('Login credentials:', credentials)
  // TODO: Call your API here
  userStore.login(credentials)
  isLoginModalOpen.value = false
}

const handleRegister = (userData) => {
  console.log('Register data:', userData)
  // TODO: Call your API here
  userStore.register(userData)
  isLoginModalOpen.value = false
}

// Focus search input when opened
watch(isSearchOpen, async (newVal) => {
  if (newVal) {
    await nextTick()
    searchInput.value?.focus()
  }
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
