<template>
  <!-- SECTION BACKGROUND -->
  <section class="py-32 bg-pink-100/40">
    <div class="max-w-screen-xl mx-auto px-4 space-y-24">

      <!-- MAIN CARD -->
      <div class="rounded-3xl bg-pink-50 px-8 py-20 lg:px-16">
        <!-- TITLE -->
        <h2 class="text-center text-4xl font-semibold mb-20">
          Jak to działa?
        </h2>

        <div class="grid gap-16 lg:grid-cols-2 items-center">
          <!-- LEFT: STEPS -->
          <div class="space-y-10 max-w-md">
            <div
              v-for="(step, index) in steps"
              :key="step.title"
              class="relative bg-white rounded-2xl p-6 shadow-sm"
            >
              <div class="flex gap-4">
                <!-- ICON PLACEHOLDER -->
                <div
                  class="h-10 w-10 rounded-full bg-muted
                         flex items-center justify-center"
                >
                  <span class="text-xs">icon</span>
                </div>

                <div>
                  <h3 class="font-medium">
                    {{ step.title }}
                  </h3>
                  <p class="text-sm text-muted-foreground">
                    {{ step.description }}
                  </p>
                </div>
              </div>

              <!-- CONNECTOR -->
              <div
                v-if="index < steps.length - 1"
                class="absolute left-10 bottom-[-24px]
                       h-6 w-px bg-border"
              />
            </div>
          </div>

          <!-- RIGHT: IMAGE -->
          <div class="flex justify-center">
            <div
              class="h-96 w-96 rounded-full bg-muted
                     flex items-center justify-center"
            >
              <span class="text-sm text-muted-foreground">
                Image
              </span>
            </div>
          </div>
        </div>

        <!-- CTA -->
        <div class="text-center mt-20 space-y-6">
          <p class="text-lg font-medium">
            Masz więcej pytań?
          </p>
          <p class="text-muted-foreground max-w-xl mx-auto">
            Odwiedź nasz dział pomocy, gdzie znajdziesz poradniki video
          </p>

          <UButton class="rounded-xl px-8">
            Zobacz tutoriale w Akademii Pana Kajetana
          </UButton>
        </div>
      </div>

      <!-- TRUST BADGES (6) -->
      <div
        class="grid gap-6
               sm:grid-cols-2
               lg:grid-cols-3"
      >
        <div
          v-for="badge in trustBadges"
          :key="badge.text"
          class="bg-white rounded-full px-6 py-4
                 flex items-center justify-center gap-2
                 shadow-sm text-sm"
        >
          <span class="font-semibold">{{ badge.value }}</span>
          <span class="text-muted-foreground">{{ badge.text }}</span>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
const steps = [
  {
    title: 'Wybierz kartę',
    description:
      'Użyj konfiguratora lub filtrów, aby znaleźć idealną kartę.'
  },
  {
    title: 'Kup online',
    description:
      'Szybki i bezpieczny proces zakupu. Potwierdzenie e-mailem.'
  },
  {
    title: 'Aktywuj',
    description:
      'Aktywuj kartę kiedy chcesz – przed lub podczas podróży.'
  }
]

const trustBadges = [
  { value: '99%', text: 'Skuteczność aktywacji' },
  { value: '4.5/5', text: '60 tysięcy opinii Trustpilot' },
  { value: '99%', text: 'Skuteczność aktywacji' },
  { value: '+10M', text: 'Zadowolonych podróżnych' },
  { value: '24h', text: 'Wysyłka zamówień' },
  { value: '24h', text: 'Aktywacja eSIM' }
]
</script>
