<template>
  <div
    class="relative z-50 bg-gradient-to-r from-[#3B4D8F] to-[#1C337F] text-white"
  >
    <div
      class="max-w-screen-xl mx-auto px-4
             h-10 flex items-center justify-between gap-4"
    >
      <!-- PREV -->
      <button
        @click="previous"
        class="h-8 w-8 flex items-center justify-center
               rounded-full hover:bg-white/10 transition shrink-0"
        aria-label="Previous announcement"
      >
        <ChevronLeft class="h-4 w-4" />
      </button>

      <!-- TEXT WITH TIMER -->
      <transition name="slide-fade" mode="out-in">
        <div
          :key="currentIndex"
          class="flex-1 flex items-center justify-center gap-2 text-sm font-medium"
        >
          <template v-if="currentIndex === 0">
            <!-- Black Friday Announcement with Timer -->
            <span>Black Friday! Mamy dla Ciebie 25% zniżki na pierwsze zamówienie! Zostało:</span>
            <div class="flex items-center gap-1 font-bold">
              <span>{{ timeLeft.hours.toString().padStart(2, '0') }}</span>
              <span>h</span>
              <span>:</span>
              <span>{{ timeLeft.minutes.toString().padStart(2, '0') }}</span>
              <span>g</span>
              <span>:</span>
              <span>{{ timeLeft.seconds.toString().padStart(2, '0') }}</span>
              <span>m</span>
            </div>
          </template>
          <template v-else>
            {{ announcements[currentIndex] }}
          </template>
        </div>
      </transition>

      <!-- NEXT -->
      <button
        @click="next"
        class="h-8 w-8 flex items-center justify-center
               rounded-full hover:bg-white/10 transition shrink-0"
        aria-label="Next announcement"
      >
        <ChevronRight class="h-4 w-4" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const currentIndex = ref(0)

// Black Friday end date - ustaw datę końca promocji
const blackFridayEnd = new Date('2024-12-13T23:59:59')

const timeLeft = ref({
  hours: 0,
  minutes: 0,
  seconds: 0
})

const announcements = computed(() => [
  'Black Friday', // Index 0 - special with timer
  'Wsparcie 7 dni w tygodniu',
  'Gwarancja działania',
  '100% zwrotu pieniędzy'
])

let timerInterval = null

const updateTimer = () => {
  const now = new Date()
  const difference = blackFridayEnd - now

  if (difference > 0) {
    timeLeft.value = {
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    }
  } else {
    timeLeft.value = { hours: 0, minutes: 0, seconds: 0 }
    if (timerInterval) {
      clearInterval(timerInterval)
    }
  }
}

const next = () => {
  currentIndex.value =
    (currentIndex.value + 1) % announcements.value.length
}

const previous = () => {
  currentIndex.value =
    (currentIndex.value - 1 + announcements.value.length)
    % announcements.value.length
}

onMounted(() => {
  updateTimer()
  timerInterval = setInterval(updateTimer, 1000)
})

onUnmounted(() => {
  if (timerInterval) {
    clearInterval(timerInterval)
  }
})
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
