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
          max-w-[1214px] mx-auto
          rounded-[24px]
          px-12 py-12
          flex items-center justify-between
        "
        style="gap: 68px;"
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
            :style="buttonStyle"
            class="
              mt-6
              h-[46px] px-8
              rounded-[20px]
              font-medium
              border-2
              transition-all duration-200
              !bg-white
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
          <img
            src="@/assets/images/ad-image.png"
            alt="eSIM Card"
            class="
              w-[378px] h-[295px]
              object-contain
            "
            style="mix-blend-mode: luminosity;"
          />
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
    ? 'bg-[linear-gradient(135deg,#DE2458_0%,#C72654_100%)] shadow-[0_20px_80px_rgba(0,0,0,0.35)]'
    : 'bg-[linear-gradient(135deg,#273E8E_0%,#1C337F_100%)] shadow-[0_20px_80px_rgba(0,0,0,0.35)]'
)

/**
 * BUTTON WITH MAIN.CSS CLASSES
 */
const buttonClass = computed(() =>
  props.variant === 'pink'
    ? '!text-[#B51246] hover:!bg-[#B51246] hover:!text-white !border-transparent hover:!border-white'
    : '!text-[#1C337F] hover:!bg-[#1C337F] hover:!text-white !border-transparent hover:!border-white'
)

const buttonStyle = computed(() => ({
  fontSize: '15px',
  backgroundColor: props.variant === 'pink' ? '#ffffff' : '#ffffff',
}))
</script>
