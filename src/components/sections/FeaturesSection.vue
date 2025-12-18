<template>
  <section
    class="
      relative overflow-hidden
      py-20
      bg-[linear-gradient(180deg,#F4F6FB_0%,#FFFFFF_55%,#F6F8FC_100%)]

      before:absolute before:inset-0
      before:bg-[repeating-linear-gradient(-25deg,rgba(28,51,127,0.06)_0px,rgba(28,51,127,0.06)_1px,transparent_1px,transparent_48px)]
      before:pointer-events-none
    "
  >
    <div class="relative z-10 max-w-screen-xl mx-auto px-4">
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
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
          <!-- TITLE - ->
          <h3
            class="font-onest text-[20px] font-[700] leading-[26px] text-[#1C337F]"
          >
            {{ feature.title }}
          </h3>

          <-- DESCR IPTION -->
          <p
            class="mt-3
                   font-onest text-[14px]
                   leading-[22px]
                   text-[#1C337F]/80"
          >
            {{ feature.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const features = [
  {
    title: 'Gwarancja działania',
    description:
      'Zgłoś problem techniczny w ciągu 72h od aktywacji, a jeśli nie rozwiążemy go w 24h, zwrócimy Ci 100% kosztów.'
  },
  {
    title: 'Gwarancja najniższej ceny',
    description:
      'Jeśli znajdziesz tę samą kartę gdziekolwiek taniej na miejscu w USA, zwrócimy Ci podwójną różnicę w kosztach.'
  },
  {
    title: 'Dostawa zawsze na czas',
    description:
      'Jeśli przesyłka nie dojdzie w deklarowanym terminie przed Twoim wylotem, zwrócimy Ci 100% kosztów.'
  },
  {
    title: 'Obsługa 8–22 po polsku',
    description:
      'Jeśli przesyłka nie dojdzie w deklarowanym terminie przed Twoim wylotem, zwrócimy Ci 100% kosztów.'
  }
]
</script>
