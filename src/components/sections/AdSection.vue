<template>
  <section :class="sectionBgClass" class="py-20">
    <div class="max-w-screen-xl mx-auto px-4">
      <div :class="wrapperClass" class="
          relative overflow-hidden
          max-w-[1214px] mx-auto
          rounded-[24px]
          px-12 py-12
          flex items-center justify-between
          h-[295px]
        " style="gap: 68px;">
        <!-- LEFT -->
        <div class="max-w-xl">
          <span class="
              inline-block mb-4
              px-3 py-1
              rounded-md
              bg-[#FFD84D]
              text-[12px] font-semibold text-black
            ">
            Tylko online
          </span>
          <h2 class="font-onest text-[36px] font-[700] leading-[1.2] text-white">
            Kup USA Budget 3 GB
          </h2>
          <p class="mt-2
                   font-onest text-[18px]
                   leading-[26px]
                   text-white/90">
            i zyskaj dodatkowe 7 dni za darmo
          </p>
          <!-- BUTTON -->
          <UButton
            size="lg"
            variant="solid"
            color="white"
            class="mt-6"
            @click="router.push('/products')"
          >
            Sprawdź
          </UButton>
        </div>
        <!-- RIGHT - ORIGINAL SIZE -->
        <div class="hidden md:block absolute right-0 top-0 bottom-0">
          <div class="
              absolute top-8 right-15
              px-3 py-1.5
              rounded-md
              bg-[#FFD84D]
              text-black font-semibold text-[15px]
              z-10
            ">
            📱 eSIM
          </div>
          <img
            src="@/assets/images/ad-image.png"
            alt="eSIM Card"
            class="h-full w-auto object-contain"
            style="mix-blend-mode: luminosity;"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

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
</script>
