<template>
  <section
    class="
      relative py-28
      bg-[linear-gradient(180deg,#F4F6FB_0%,#FFFFFF_55%,#F6F8FC_100%)]
    "
  >
    <div class="max-w-screen-xl mx-auto px-4">
      <!-- TITLE -->
      <h2 class="text-h2 text-[#1C337F] text-center mb-16">
        Opinie klientów
      </h2>

      <!-- REVIEWS CAROUSEL/GRID -->
      <div class="relative">
        <!-- Scrollable container with 2 rows -->
        <div
          ref="scrollContainer"
          class="
            grid grid-rows-2 grid-flow-col
            gap-6
            overflow-x-auto scrollbar-hide
            auto-cols-[300px]
            snap-x snap-mandatory scroll-smooth
            pb-4
          "
          style="scrollbar-width: none; -ms-overflow-style: none;"
        >
          <div
            v-for="review in reviews"
            :key="review.author + review.text"
            class="
              bg-white
              rounded-[24px]
              p-6
              shadow-[0_8px_24px_rgba(28,51,127,0.08)]
              flex flex-col
              snap-start
              transition-shadow
              hover:shadow-[0_12px_32px_rgba(28,51,127,0.12)]
            "
          >
            <!-- STARS -->
            <div class="flex gap-1 text-[#FBBF24] text-lg mb-4">
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </div>

            <!-- TEXT -->
            <p class="text-body-small text-[#1C337F]/80 leading-[1.6] flex-1">
              {{ review.text }}
            </p>

            <!-- AUTHOR -->
            <div class="flex items-center gap-3 mt-6 pt-4 border-t border-gray-100">
              <!-- Avatar with Facebook icon -->
              <div class="relative">
                <div
                  class="
                    h-12 w-12 rounded-full
                    flex items-center justify-center
                    font-bold text-white text-lg
                  "
                  :style="{ backgroundColor: review.avatarColor }"
                >
                  {{ review.initials }}
                </div>
                <!-- Facebook badge -->
                <div
                  class="
                    absolute -bottom-1 -right-1
                    w-5 h-5 rounded-full
                    bg-[#1877F2]
                    flex items-center justify-center
                    border-2 border-white
                  "
                >
                  <svg
                    class="w-3 h-3 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                    />
                  </svg>
                </div>
              </div>

              <div class="text-sm leading-tight">
                <div class="font-semibold text-[#1C337F]">
                  {{ review.author }}
                </div>
                <div class="text-xs text-[#1C337F]/60 mt-0.5">
                  {{ review.time }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation Arrows -->
        <div class="flex items-center justify-center gap-4 mt-8">
          <button
            @click="scroll('left')"
            class="
              w-10 h-10 rounded-full
              bg-white
              shadow-md
              flex items-center justify-center
              text-[#1C337F]
              hover:bg-gray-50
              transition-colors
              disabled:opacity-50 disabled:cursor-not-allowed
            "
            :disabled="scrollPosition <= 0"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <!-- Dots indicator -->
          <div class="flex gap-2">
            <button
              v-for="(dot, index) in totalPages"
              :key="index"
              @click="scrollToPage(index)"
              class="
                w-2 h-2 rounded-full
                transition-all
              "
              :class="
                currentPage === index
                  ? 'bg-[#1C337F] w-6'
                  : 'bg-[#1C337F]/30 hover:bg-[#1C337F]/50'
              "
            />
          </div>

          <button
            @click="scroll('right')"
            class="
              w-10 h-10 rounded-full
              bg-white
              shadow-md
              flex items-center justify-center
              text-[#1C337F]
              hover:bg-gray-50
              transition-colors
              disabled:opacity-50 disabled:cursor-not-allowed
            "
            :disabled="scrollPosition >= maxScroll"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const reviews = [
  {
    author: 'marco Rdzun77',
    initials: 'M',
    time: '15 dni temu',
    avatarColor: '#9B87F5',
    text: 'Dzięki kartom Verizon moja podróż była bezproblemowa. Zasięg w USA doskonały, a ceny bardzo konkurencyjne. Polecam każdemu podróżnikowi!'
  },
  {
    author: 'Łukasz Lukerman',
    initials: 'Ł',
    time: '3 dni temu',
    avatarColor: '#F59E0B',
    text: 'Karty od SimCorner sprawiły, że moja podróż po Stanach była niezwykle udana. Świetny zasięg i transfer danych. Z pewnością skorzystam ponownie!'
  },
  {
    author: 'Adam Homa',
    initials: 'A',
    time: '15 dni temu',
    avatarColor: '#EF4444',
    text: 'Dzięki SimOptions moja podróż po USA była niezwykle udana. Świetny zasięg i transfer danych. Z pewnością skorzystam ponownie!'
  },
  {
    author: 'Adam Homa',
    initials: 'A',
    time: '15 dni temu',
    avatarColor: '#EF4444',
    text: 'Dzięki SimOptions moja podróż po USA była niezwykle udana. Świetny zasięg i transfer danych. Z pewnością skorzystam ponownie!'
  },
  {
    author: 'natan maciej milaszewski',
    initials: 'N',
    time: '15 dni temu',
    avatarColor: '#F59E0B',
    text: 'Karty od Globalesim sprawiły, że moja podróż po Stanach była niezwykle udana. Świetny zasięg i transfer danych. Z pewnością skorzystam ponownie!'
  },
  {
    author: 'marco Rdzun77',
    initials: 'M',
    time: '15 dni temu',
    avatarColor: '#9B87F5',
    text: 'Dzięki kartom Verizon moja podróż była bezproblemowa. Zasięg w USA doskonały, a ceny bardzo konkurencyjne. Polecam każdemu podróżnikowi!'
  },
  {
    author: 'Łukasz Lukerman',
    initials: 'Ł',
    time: '3 dni temu',
    avatarColor: '#F59E0B',
    text: 'Karty od SimCorner sprawiły, że moja podróż po Stanach była niezwykle udana. Świetny zasięg i transfer danych. Z pewnością skorzystam ponownie!'
  },
  {
    author: 'natan maciej milaszewski',
    initials: 'N',
    time: '15 dni temu',
    avatarColor: '#F59E0B',
    text: 'Karty od Globalesim sprawiły, że moja podróż po Stanach była niezwykle udana. Świetny zasięg i transfer danych. Z pewnością skorzystam ponownie!'
  },
  {
    author: 'Łukasz Lukerman',
    initials: 'Ł',
    time: '3 dni temu',
    avatarColor: '#F59E0B',
    text: 'Karty od SimCorner sprawiły, że moja podróż po Stanach była niezwykle udana. Świetny zasięg i transfer danych. Z pewnością skorzystam ponownie!'
  }
]

const scrollContainer = ref(null)
const scrollPosition = ref(0)
const maxScroll = ref(0)
const currentPage = ref(0)

const itemsPerPage = 8
const totalPages = computed(() => Math.ceil(reviews.length / itemsPerPage))

const scroll = (direction) => {
  if (!scrollContainer.value) return

  const scrollAmount = 324
  const columnsPerScroll = 4
  const newPosition =
    direction === 'left'
      ? scrollContainer.value.scrollLeft - scrollAmount * columnsPerScroll
      : scrollContainer.value.scrollLeft + scrollAmount * columnsPerScroll

  scrollContainer.value.scrollTo({
    left: newPosition,
    behavior: 'smooth'
  })
}

const scrollToPage = (pageIndex) => {
  if (!scrollContainer.value) return

  const scrollAmount = 324 * 4
  scrollContainer.value.scrollTo({
    left: scrollAmount * pageIndex,
    behavior: 'smooth'
  })
}

const updateScrollPosition = () => {
  if (!scrollContainer.value) return
  scrollPosition.value = scrollContainer.value.scrollLeft
  maxScroll.value =
    scrollContainer.value.scrollWidth - scrollContainer.value.clientWidth
  currentPage.value = Math.round(scrollPosition.value / (324 * 4))
}

onMounted(() => {
  if (scrollContainer.value) {
    scrollContainer.value.addEventListener('scroll', updateScrollPosition)
    updateScrollPosition()
  }
})

onUnmounted(() => {
  if (scrollContainer.value) {
    scrollContainer.value.removeEventListener('scroll', updateScrollPosition)
  }
})
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
