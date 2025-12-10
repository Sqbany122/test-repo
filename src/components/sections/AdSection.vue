<template>
  <section
    :class="sectionBgClass"
    class="py-20"
  >
    <div class="max-w-screen-xl mx-auto px-4">
      <div
        :class="wrapperClass"
        class="
          relative overflow-hidden
          rounded-[28px]
          px-10 py-10
          md:px-14 md:py-12
          flex items-center justify-between gap-10
        "
      >
        <!-- LEFT -->
        <div class="max-w-xl">
          <span
            class="
              inline-block mb-4
              px-3 py-1
              rounded-md
              bg-[#E6FF4F]
              text-[12px] font-semibold text-black
            "
          >
            Tylko online
          </span>

          <h2
            class="font-onest text-[36px] font-[700] leading-[1.2] text-white"
          >
            Kup USA Budget 3 GB
          </h2>

          <p
            class="mt-2
                   font-onest text-[18px]
                   leading-[26px]
                   text-white/90"
          >
            i zyskaj dodatkowe 7 dni za darmo
          </p>

          <!-- BUTTON -->
          <button
            :class="buttonClass"
            class="
              mt-6
              h-[46px] px-8
              rounded-full
              font-onest font-[700] text-[15px]

              border-2 border-transparent
              transition-colors duration-200
            "
          >
            Sprawdź
          </button>
        </div>

        <!-- RIGHT -->
        <div class="hidden md:block relative">
          <div
            class="
              absolute top-5 right-5
              px-3 py-1.5
              rounded-md
              bg-[#FFD84D]
              text-black font-semibold text-sm
              z-10
            "
          >
            📱 eSIM
          </div>

          <div
            class="
              w-[240px] h-[320px]
              rounded-[24px]
              bg-white/10
              backdrop-blur
              flex items-center justify-center
              text-white/50
            "
          >
            image
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'blue', // 'blue' | 'pink'
  }
})

const sectionBgClass = computed(() =>
  props.variant === 'pink'
    ? 'bg-[#D91D52]'
    : 'bg-[#1C337F]'
)

const wrapperClass = computed(() =>
  props.variant === 'pink'
    ? 'bg-[linear-gradient(135deg,#E12B62_0%,#B51246_100%)] shadow-[0_20px_48px_rgba(0,0,0,0.35)]'
    : 'bg-[linear-gradient(135deg,#273E8E_0%,#1C337F_100%)] shadow-[0_20px_48px_rgba(0,0,0,0.35)]'
)

/**
 * ✅ NEGATIVE HOVER BUTTON
 */
const buttonClass = computed(() =>
  props.variant === 'pink'
    ? `
      bg-white
      text-[#B51246]

      hover:bg-[#B51246]
      hover:text-white
      hover:border-white
    `
    : `
      bg-white
      text-[#1C337F]

      hover:bg-[#1C337F]
      hover:text-white
      hover:border-white
    `
)
</script>
