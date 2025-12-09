<template>
  <div
    class="relative z-50 bg-black text-white"
  >
    <div
      class="max-w-screen-xl mx-auto px-4
             h-10 flex items-center justify-between gap-4"
    >
      <!-- PREV -->
      <button
        @click="previous"
        class="h-8 w-8 flex items-center justify-center
               rounded-full hover:bg-white/10 transition"
        aria-label="Previous announcement"
      >
        <ChevronLeft class="h-4 w-4" />
      </button>

      <!-- TEXT -->
      <transition name="slide-fade" mode="out-in">
        <p
          :key="currentIndex"
          class="flex-1 text-center text-sm font-medium"
        >
          {{ announcements[currentIndex] }}
        </p>
      </transition>

      <!-- NEXT -->
      <button
        @click="next"
        class="h-8 w-8 flex items-center justify-center
               rounded-full hover:bg-white/10 transition"
        aria-label="Next announcement"
      >
        <ChevronRight class="h-4 w-4" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const currentIndex = ref(0)

const announcements = computed(() => [
  'Wsparcie 7 dni w tygodniu',
  'Gwarancja działania',
  '100% zwrotu pieniędzy'
])

const next = () => {
  currentIndex.value =
    (currentIndex.value + 1) % announcements.value.length
}

const previous = () => {
  currentIndex.value =
    (currentIndex.value - 1 + announcements.value.length)
    % announcements.value.length
}
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(12px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(-12px);
}
</style>
