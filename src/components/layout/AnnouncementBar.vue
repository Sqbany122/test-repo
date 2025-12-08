<template>
  <div class="bg-black text-primary-foreground py-2 px-4">
    <div class="max-w-screen-xl mx-auto flex items-center justify-between gap-4">
      <!-- Previous Button -->
      <button @click="previous" class="p-1 hover:bg-white/10 rounded transition-colors"
        aria-label="Previous announcement">
        <ChevronLeft class="size-4" />
      </button>

      <!-- Announcement Text -->
      <transition name="slide-fade" mode="out-in">
        <p :key="currentIndex" class="text-center flex-1 text-sm">
          {{ announcements[currentIndex] }}
        </p>
      </transition>

      <!-- Next Button -->
      <button @click="next" class="p-1 hover:bg-white/10 rounded transition-colors" aria-label="Next announcement">
        <ChevronRight class="size-4" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const i18n = useI18n()

const currentIndex = ref(0)
const autoPlayInterval = ref(null)

const announcements = computed(() => [
  'Wsparcie 7 dni w tygodniu',
  'Gwarancja działania',
  '100% zwrotu pieniędzy'
])

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % announcements.length
}

const previous = () => {
  currentIndex.value = (currentIndex.value - 1 + announcements.length) % announcements.length
}

// Auto-play functionality
const startAutoPlay = () => {
  autoPlayInterval.value = setInterval(() => {
    next()
  }, 5000) // Change every 5 seconds
}

const stopAutoPlay = () => {
  if (autoPlayInterval.value) {
    clearInterval(autoPlayInterval.value)
    autoPlayInterval.value = null
  }
}

onMounted(() => {
  // startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>

<style scoped>
/* Slide fade transition */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}

.slide-fade-enter-from {
  transform: translateX(20px);
  opacity: 0;
}

.slide-fade-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}
</style>
