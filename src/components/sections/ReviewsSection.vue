<template>
  <section
    class="
      relative py-28
      bg-[linear-gradient(180deg,#F4F6FB_0%,#FFFFFF_55%,#F6F8FC_100%)]
    "
  >
    <div class="max-w-screen-xl mx-auto px-4">

      <!-- TITLE -->
      <h2
        class="
          font-onest text-[40px] font-[700]
          leading-[1.2]
          text-[#1C337F]
          text-center mb-20
        "
      >
        Opinie klientów
      </h2>

      <!-- REVIEWS GRID -->
      <div
        class="
          grid gap-10
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >
        <div
          v-for="review in reviews"
          :key="review.author + review.text"
          class="
            bg-white
            rounded-[28px]
            p-6
            shadow-[0_20px_56px_rgba(28,51,127,0.14)]
            flex flex-col justify-between
          "
        >
          <!-- STARS BADGE -->
          <div
            class="
              inline-flex gap-1
              bg-[#FFEFD6]
              text-[#F59E0B]
              px-3 py-1
              rounded-full
              w-fit
              text-sm
            "
          >
            ★★★★★
          </div>

          <!-- TEXT -->
          <p
            class="
              mt-4
              text-sm
              leading-[22px]
              text-[#1C337F]/85
            "
          >
            {{ review.text }}
          </p>

          <!-- AUTHOR -->
          <div class="flex items-center gap-3 mt-6">
            <div
              class="
                h-10 w-10 rounded-full
                bg-[#E6EBFF]
                flex items-center justify-center
                font-[700]
                text-[#1C337F]
              "
            >
              {{ review.initials }}
            </div>

            <div class="text-sm leading-tight">
              <div class="font-[600] text-[#1C337F]">
                {{ review.author }}
              </div>
              <div class="text-xs text-[#1C337F]/60">
                {{ review.time }}
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
const reviews = [
  {
    author: 'marco Rdzun77',
    initials: 'M',
    time: '15 dni temu',
    text:
      'Dzięki kartom Verizon moja podróż była bezproblemowa. Zasięg w USA doskonały, a ceny bardzo konkurencyjne. Polecam każdemu podróżnikowi!'
  },
  {
    author: 'Łukasz Lukerman',
    initials: 'Ł',
    time: '3 dni temu',
    text:
      'Karty od SimCorner sprawiły, że moja podróż po Stanach była niezwykle udana. Świetny zasięg i transfer danych. Z pewnością skorzystam ponownie!'
  },
  {
    author: 'Adam Homa',
    initials: 'A',
    time: '15 dni temu',
    text:
      'Dzięki SimOptions moja podróż po USA była bardzo udana. Świetny zasięg i szybki transfer danych.'
  },
  {
    author: 'natan maciej milaszewski',
    initials: 'N',
    time: '15 dni temu',
    text:
      'Karty od Globalesim działały bez zarzutu. Stabilne połączenie i zero problemów.'
  },
  {
    author: 'marco Rdzun77',
    initials: 'M',
    time: '15 dni temu',
    text:
      'Zasięg doskonały, ceny konkurencyjne, szybka aktywacja. Idealne rozwiązanie na podróż.'
  },
  {
    author: 'Łukasz Lukerman',
    initials: 'Ł',
    time: '3 dni temu',
    text:
      'Świetny transfer danych i bezproblemowa aktywacja. Wszystko zgodnie z opisem.'
  },
  {
    author: 'Adam Homa',
    initials: 'A',
    time: '15 dni temu',
    text:
      'Polecam każdemu podróżnikowi. Internet działał perfekcyjnie przez cały wyjazd.'
  },
  {
    author: 'marco Rdzun77',
    initials: 'M',
    time: '15 dni temu',
    text:
      'Bezproblemowa podróż po USA – żadnych niespodzianek z zasięgiem.'
  }
]
</script>
