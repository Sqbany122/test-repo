<template>
  <header class="sticky top-4 z-40">
    <div class="max-w-screen-xl mx-auto px-4">
      <div
        class="bg-white/95 backdrop-blur
               rounded-full shadow-lg
               h-16 px-6
               flex items-center justify-between gap-6"
      >
        <!-- LOGO -->
        <RouterLink to="/" class="flex items-center gap-2 shrink-0">
          <img :src="logo" alt="KartySimusa" class="h-6 w-auto" />
        </RouterLink>

        <!-- NAV LINKS -->
        <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-primary">
          <RouterLink to="/products" class="hover:opacity-80">Sklep</RouterLink>
          <RouterLink to="/promotions" class="hover:opacity-80">Promocje</RouterLink>
          <RouterLink to="/faq" class="hover:opacity-80">FAQ</RouterLink>
          <RouterLink to="/contact" class="hover:opacity-80">Kontakt</RouterLink>
        </nav>

        <!-- RIGHT ACTIONS -->
        <div class="hidden md:flex items-center gap-5">
          <!-- HELP -->
          <div class="flex items-center gap-2 text-sm text-primary">
            <HelpCircle class="h-5 w-5 text-primary" />
            <div class="leading-tight">
              <div class="font-medium">Masz pytanie?</div>
              <div class="text-xs opacity-70">
                Zadzwoń +48 000 000 000
              </div>
            </div>
          </div>

          <!-- CTA -->
          <UButton class="rounded-full px-6">
            Dodaj
          </UButton>

          <!-- ICONS -->
          <button class="hover:opacity-80">
            <Search class="h-5 w-5" />
          </button>

          <button class="hover:opacity-80">
            <User class="h-5 w-5" />
          </button>

          <button class="relative hover:opacity-80">
            <ShoppingCart class="h-5 w-5" />
            <span
              class="absolute -top-2 -right-2
                     bg-red-500 text-white text-[10px]
                     h-4 min-w-[16px] px-1
                     rounded-full flex items-center justify-center"
            >
              12
            </span>
          </button>
        </div>

        <!-- MOBILE -->
        <button class="md:hidden">
          ☰
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import logo from '@/assets/images/logo.png'
import {
  HelpCircle,
  Search,
  User,
  ShoppingCart
} from 'lucide-vue-next'
</script>
