<template>
  <section
    class="
      relative overflow-hidden
      -mt-[146px]
      bg-[linear-gradient(180deg,#F4F6FB_0%,#FFFFFF_55%,#F6F8FC_100%)]
      before:absolute before:inset-0
      before:bg-[repeating-linear-gradient(-25deg,rgba(28,51,127,0.06)_0px,rgba(28,51,127,0.06)_1px,transparent_1px,transparent_48px)]
      before:pointer-events-none
    "
  >
    <!-- HERO CONTENT -->
    <div
      class="
        relative z-10
        max-w-screen-xl mx-auto px-4
        pt-[162px] pb-16
        grid gap-16
        md:grid-cols-2 md:items-center
      "
    >
      <!-- LEFT SIDE -->
      <div class="space-y-8">
        <!-- HERO HEADLINE -->
        <h1 class="text-h1 text-[#1C337F] leading-[1.1]">
          <span class="block">Szybki wybór.</span>
          <span class="block">Prosta aktywacja.</span>
          <span class="block">Zero stresu.</span>
        </h1>

        <!-- CONFIGURATOR CARD -->
        <div
          class="
            w-full max-w-[511px]
            min-h-[264px]
            rounded-[48px]
            p-[32px]
            space-y-[16px]
            text-white
            bg-[linear-gradient(135deg,#495B98_0%,#192D72_100%)]
            shadow-[7px_11px_40px_4px_rgba(28,51,127,0.44)]
          "
        >
          <h2 class="text-h4 text-white">Prosty konfigurator</h2>
          <p class="text-body-base text-white/80">
            Dobierz kartę SIM w kilku krokach, a my zadbamy o to,
            abyś dostał dokładnie to, czego potrzebujesz —
            wygodnie i w dobrej cenie.
          </p>

          <!-- START BUTTON -->
          <button
            class="
              w-full h-[48px] rounded-[20px]
              font-medium
              transition-all
              !bg-[#D9214E] !text-white
              hover:!bg-[#AD1A3E]
              active:!bg-[#971736]
            "
          >
            Rozpocznij
          </button>
        </div>

        <!-- SEPARATOR -->
        <div class="flex items-center gap-4 max-w-[511px]">
          <div class="flex-1 h-px bg-[#1C337F]/20" />
          <span class="text-label-extra-small text-[#1C337F]/60">lub</span>
          <div class="flex-1 h-px bg-[#1C337F]/20" />
        </div>

        <!-- SHOP BUTTON -->
        <div class="max-w-[511px]">
          <button
            class="
              w-full h-[48px] rounded-[20px]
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
            Idź do sklepu
          </button>
        </div>
      </div>

      <!-- RIGHT SIDE -->
      <div class="relative flex justify-center items-center">
        <img
          src="@/assets/images/hero.png"
          alt="Kup kartę SIM"
          class="
            w-[520px]
            h-auto
            object-contain
            pointer-events-none
            select-none
          "
        />
      </div>
    </div>

    <!-- FEATURES CARDS -->
    <div class="relative z-10 max-w-screen-xl mx-auto px-4 pb-20">
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="feature in features"
          :key="feature.title"
          class="
            p-8
            rounded-[32px]
            bg-white
            text-center
            border border-[#1C337F]/15
            shadow-[0_10px_28px_rgba(28,51,127,0.10)]
            transition-shadow duration-300 ease-out
            hover:shadow-[0_18px_40px_rgba(28,51,127,0.22)]
          "
        >
          <!-- ICON -->
          <div class="mb-4 flex justify-center">
            <component
              :is="feature.icon"
              class="h-12 w-12 text-[#1C337F]"
            />
          </div>

          <!-- TITLE -->
          <h3 class="text-h6 text-[#1C337F] mb-3">
            {{ feature.title }}
          </h3>

          <!-- DESCRI PTION -->
          <p class="text-body-small text-[#1C337F]/80">
            {{ feature.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  CheckCircle,
  DollarSign,
  Clock,
  MessageCircle
} from 'lucide-vue-next'

const features = [
  {
    icon: CheckCircle,
    title: 'Gwarancja działania',
    description:
      'Zgłoś problem techniczny w ciągu 72h od aktywacji, a jeśli nie rozwiążemy go w 24h, zwrócimy Ci 100% kosztów.'
  },
  {
    icon: DollarSign,
    title: 'Gwarancja najniższej ceny',
    description:
      'Jeśli znajdziesz tę samą kartę gdziekolwiek taniej na miejscu w USA, zwrócimy Ci podwójną różnicę w kosztach.'
  },
  {
    icon: Clock,
    title: 'Dostawa zawsze na czas',
    description:
      'Jeśli przesyłka nie dojdzie w deklarowanym terminie przed Twoim wylotem, zwrócimy Ci 100% kosztów.'
  },
  {
    icon: MessageCircle,
    title: 'Obsługa 8–22 po polsku',
    description:
      'Jeśli przesyłka nie dojdzie w deklarowanym terminie przed Twoim wylotem, zwrócimy Ci 100% kosztów.'
  }
]
</script>
