<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'pink', // 'pink' | 'blue'
  },
})

const variantClasses = computed(() =>
  props.variant === 'blue'
    ? 'bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700'
    : 'bg-gradient-to-r from-pink-600 via-rose-600 to-pink-500'
)

const badgeClasses = computed(() =>
  props.variant === 'blue'
    ? 'bg-yellow-400 text-black'
    : 'bg-white text-pink-600'
)

const buttonClasses = computed(() =>
  props.variant === 'blue'
    ? 'bg-white text-blue-900 hover:bg-white/90'
    : 'bg-white text-pink-600 hover:bg-white/90'
)
</script>

<template>
  <section class="py-24">
    <div class="max-w-screen-xl mx-auto px-4">
      <div
        class="relative overflow-hidden rounded-3xl text-white"
        :class="variantClasses"
      >
        <div class="grid md:grid-cols-2 gap-12 items-center p-10 md:p-14">
          <!-- LEFT -->
          <div class="space-y-6 max-w-xl">
            <span
              class="inline-block px-3 py-1 text-xs rounded-full font-medium"
              :class="badgeClasses"
            >
              Tylko online
            </span>

            <h2 class="text-3xl md:text-4xl font-semibold leading-tight">
              Kup USA Budget 3 GB
              <br />
              i zyskaj dodatkowe 7 dni za darmo
            </h2>

            <UButton :class="buttonClasses">
              Sprawdź
            </UButton>
          </div>

          <!-- RIGHT -->
          <div class="relative flex justify-end">
            <div
              class="h-64 w-64 rounded-2xl bg-white/10
                     flex items-center justify-center"
            >
              Hero image
            </div>

            <span
              class="absolute top-4 right-4
                     px-3 py-1 rounded-full text-xs font-medium"
              :class="badgeClasses"
            >
              eSIM
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
