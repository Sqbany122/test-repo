<template>
  <section
    class="
      relative py-28
      bg-[linear-gradient(180deg,#D1D6E5_0%,#F8F3ED_100%)]
    "
  >
    <div
      class="
        max-w-screen-xl mx-auto px-4
        grid gap-20
        md:grid-cols-2
      "
    >
      <!-- IMAGE -->
      <div
        class="
          hidden md:flex
          justify-center
          sticky top-28
          self-start
        "
      >
        <img
          src="@/assets/images/about.png"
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
        <h2 class="text-h2 text-primary">
          Dowiedz się więcej o nas
        </h2>

        <!-- ACCORDION -->
        <div class="space-y-4">
          <div
            v-for="(item, index) in items"
            :key="item.title"
            class="
              bg-white
              rounded-xl
              px-6 py-5
              shadow-[0_12px_32px_rgba(28,51,127,0.12)]
              cursor-pointer
              transition-all
              hover:shadow-[0_16px_40px_rgba(28,51,127,0.16)]
            "
            @click="toggle(index)"
          >
            <div class="flex items-center justify-between">
              <h3
                class="
                  font-onest
                  text-[16px]
                  font-semibold
                  leading-[24px]
                  tracking-[-0.31px]
                  text-primary
                "
              >
                {{ item.title }}
              </h3>

              <span
                class="
                  text-primary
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
                  font-onest
                  text-[16px]
                  font-normal
                  leading-[20px]
                  tracking-[-0.15px]
                  text-[#1C337F]
                  max-w-xl
                "
              >
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>

        <!-- CTA  BUTTON -->
        <button
          class="
            h-[48px]
            px-8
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
          Dowiedz się więcej
        </button>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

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
