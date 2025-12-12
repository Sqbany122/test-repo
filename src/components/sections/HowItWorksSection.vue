<template>
  <section
    class="relative py-28 overflow-hidden"
    style="background: linear-gradient(180deg, #F7D2DB 0%, #FBE8ED 100%);"
  >
    <!-- DECORATIVE DOTS -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <!-- Top left small pink -->
      <div class="absolute top-12 left-40 w-5 h-5 rounded-full bg-[#F4A6BA] opacity-50"></div>
      <!-- Top right medium pink -->
      <div class="absolute top-24 right-32 w-8 h-8 rounded-full bg-[#F4A6BA] opacity-60"></div>
      <!-- Right middle large pink -->
      <div class="absolute top-1/2 right-16 w-24 h-24 rounded-full bg-[#F4A6BA] opacity-40"></div>
      <!-- Bottom left large pink -->
      <div class="absolute bottom-24 left-16 w-20 h-20 rounded-full bg-[#F4A6BA] opacity-50"></div>
      <!-- Bottom right small pink -->
      <div class="absolute bottom-32 right-96 w-6 h-6 rounded-full bg-[#F4A6BA] opacity-55"></div>
    </div>

    <div class="max-w-screen-xl mx-auto px-4 space-y-24 relative z-10">

      <!-- MAIN CONTAINER -->
      <div
        class="
          rounded-[48px]
          px-10 py-20 lg:px-20
          bg-[#FBE8ED]
          border border-[#F7D2DB]
        "
      >
        <!-- TITLE -->
        <h2
          class="
            text-center
            font-onest
            text-[42px] font-[700]
            leading-[1.2]
            text-[#1C337F]
            mb-20
          "
        >
          Jak to działa?
        </h2>

        <div class="grid gap-20 lg:grid-cols-2 items-center">
          <!-- LEFT -->
          <div class="space-y-6 max-w-md">
            <div
              v-for="step in steps"
              :key="step.title"
              class="relative"
            >
              <div
                class="
                  bg-white
                  rounded-[24px]
                  p-6
                  transition-shadow duration-200
                  hover:shadow-[0_12px_32px_rgba(28,51,127,0.18)]
                "
              >
                <div class="flex gap-4 items-start">
                  <div class="text-2xl leading-none">
                    {{ step.icon }}
                  </div>

                  <div class="space-y-1">
                    <h3 class="font-onest font-[700] text-[#1C337F]">
                      {{ step.title }}
                    </h3>

                    <p class="text-sm leading-[22px] text-[#1C337F]/70">
                      {{ step.description }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT  IMAGE -->
          <div class="flex justify-center">
            <img
              src="@/assets/images/how-it-works.png"
              alt="Korzystanie z telefonu"
              class="max-w-[420px] w-full h-auto select-none"
            />
          </div>
        </div>

        <!-- CTA -->
        <div class="text-center mt-24 space-y-4">
          <p class="font-onest font-[700] text-[#1C337F]">
            Masz więcej pytań?
          </p>

          <p class="text-[#1C337F]/70 max-w-xl mx-auto">
            Odwiedź nasz dział pomocy, gdzie znajdziesz poradniki video
          </p>

          <button
            class="
              mt-4
              h-[48px] px-10
              rounded-[20px]
              font-medium
              transition-all
              !bg-transparent
              !border-2 !border-[#1C337F]
              !text-[#1C337F]
              hover:!bg-[#1C337F]
              hover:!text-white
              hover:!border-[#1C337F]
            "
          >
            Zobacz tutoriale w Akademii Pana Kajetana
          </button>
        </div>
      </div>

      <!-- TRUST BADGES -->
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="badge in trustBadges"
          :key="badge.text"
          class="
            bg-white
            rounded-full px-6 py-4
            flex items-center gap-4
          "
        >
          <div
            class="
              w-9 h-9
              rounded-full
              bg-[#F7D2DB]
              flex items-center justify-center
              text-[#1C337F]
              shrink-0
            "
          >
            {{ badge.icon }}
          </div>

          <div class="flex gap-2 items-baseline">
            <span
              class="
                font-onest font-[700]
                text-[#1C337F]
                text-[24px]
                leading-[1.3]
              "
            >
              {{ badge.value }}
            </span>

            <span class="text-[#1C337F]/70">
              {{ badge.text }}
            </span>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
const steps = [
  {
    icon: '💎',
    title: 'Wybierz kartę',
    description:
      'Użyj konfiguratora lub filtrów, aby znaleźć idealną kartę dla Twojej podróży'
  },
  {
    icon: '💳',
    title: 'Kup online',
    description:
      'Szybki i bezpieczny proces zakupu. Otrzymasz potwierdzenie e-mailem'
  },
  {
    icon: '🚀',
    title: 'Aktywuj',
    description:
      'Aktywuj kartę kiedy chcesz – przed lub podczas podróży. Proste instrukcje w e-mailu'
  }
]

const trustBadges = [
  { icon: '✅', value: '99%', text: 'Skuteczność aktywacji' },
  { icon: '⭐', value: '4.5/5', text: '60 tysięcy opinii Trustpilot' },
  { icon: '✅', value: '99%', text: 'Skuteczność aktywacji' },
  { icon: '👍', value: '+10M', text: 'Zadowolonych podróżnych' },
  { icon: '⏱', value: '24h', text: 'Wysyłka zamówień' },
  { icon: '⚡', value: '24h', text: 'Aktywacja eSIM' }
]
</script>
