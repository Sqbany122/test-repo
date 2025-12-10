<template>
  <section
    class="
      relative py-28
      bg-[radial-gradient(circle_at_20%_50%,#F9F3EE_0%,#F4F6FB_45%,#FFFFFF_100%)]
    "
  >
    <div
      class="
        max-w-screen-xl mx-auto px-4
        grid gap-20
        md:grid-cols-2
      "
    >
      <!-- IMAGE – ORYGINALNY KSZTAŁT PNG -->
      <div
        class="
          hidden md:flex
          justify-center
          sticky top-28
          self-start
        "
      >
        <img
          :src="aboutImage"
          alt="O nas"
          class="
            w-[420px]
            max-w-full
            h-auto
            drop-shadow-[0_32px_80px_rgba(0,0,0,0.25)]
            pointer-events-none
            select-none
          "
        />
      </div>

      <!-- CONTENT -->
      <div class="space-y-10">

        <!-- TITLE -->
        <h2
          class="
            font-onest
            text-[40px]
            font-[700]
            leading-[1.2]
            text-[#1C337F]
          "
        >
          Dowiedz się więcej o nas
        </h2>

        <!-- ACCORDION -->
        <div class="space-y-4">
          <div
            v-for="(item, index) in items"
            :key="item.title"
            class="
              bg-white
              rounded-[20px]
              px-6 py-5
              shadow-[0_12px_32px_rgba(28,51,127,0.12)]
              cursor-pointer
            "
            @click="toggle(index)"
          >
            <div class="flex items-center justify-between">
              <h3
                class="
                  font-onest
                  text-[16px]
                  font-[700]
                  text-[#1C337F]
                "
              >
                {{ item.title }}
              </h3>

              <span
                class="
                  text-[#1C337F]
                  transition-transform duration-300
                "
                :class="{ 'rotate-180': openIndex === index }"
              >
                ↓
              </span>
            </div>

            <!-- ANIMATED CONTENT -->
            <div
              class="grid transition-all duration-300 ease-out"
              :class="
                openIndex === index
                  ? 'grid-rows-[1fr] opacity-100 mt-3'
                  : 'grid-rows-[0fr] opacity-0 mt-0'
              "
            >
              <p
                class="
                  overflow-hidden
                  text-[14px]
                  leading-[22px]
                  text-[#1C337F]/70
                  max-w-xl
                "
              >
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>

        <!-- CTA – BORDER WYMUSZONY -->
        <UButton
          class="
            h-[48px]
            px-8
            rounded-full
            border-2 !border-[#1C337F]
            bg-transparent
            font-onest font-[700]
            text-[#1C337F]
            hover:bg-[#1C337F]
            hover:text-white
            transition-colors
          "
        >
          Dowiedz się więcej
        </UButton>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import aboutImage from '@/assets/images/about.png'

const openIndex = ref(1)

const toggle = (index) => {
  openIndex.value = openIndex.value === index ? null : index
}

const items = [
  {
    title: 'Wysoka jakość',
    description:
      'Oferujemy wyłącznie sprawdzone karty SIM i eSIM od renomowanych operatorów.'
  },
  {
    title: 'Szybka dostawa',
    description:
      'Aktywuj swoją kartę, kiedy tylko potrzebujesz. Szczegółowa instrukcja aktywacji zostanie wysłana na Twój adres e-mail wraz z potwierdzeniem zamówienia. Możesz również znaleźć instrukcję na naszej stronie internetowej w sekcji FAQ.'
  },
  {
    title: 'Wsparcie 7/7',
    description:
      'Nasz zespół wsparcia jest dostępny każdego dnia, aby pomóc Ci w każdej sytuacji.'
  },
  {
    title: 'Konkurencyjne ceny',
    description:
      'Zapewniamy atrakcyjne ceny i brak ukrytych kosztów.'
  },
  {
    title: 'Ciekawe promocje',
    description:
      'Regularnie przygotowujemy promocje oraz oferty specjalne.'
  }
]
</script>
