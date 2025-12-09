<template>
  <section class="relative py-32 overflow-hidden">
    <div class="max-w-screen-xl mx-auto px-4">

      <!-- TITLE -->
      <h2 class="text-4xl font-semibold text-center mb-20">
        Opinie klientów
      </h2>

      <!-- REVIEWS GRID -->
      <div
        class="grid gap-8
               sm:grid-cols-2
               lg:grid-cols-3"
      >
        <div
          v-for="review in reviews"
          :key="review.author"
          class="bg-white rounded-2xl p-6 shadow-sm space-y-4"
        >
          <!-- STARS -->
          <div class="flex gap-1">
            <span
              v-for="i in 5"
              :key="i"
              class="text-yellow-400 text-sm"
            >
              ★
            </span>
          </div>

          <!-- TEXT -->
          <p class="text-sm text-muted-foreground leading-relaxed">
            {{ review.text }}
          </p>

          <!-- AUTHOR -->
          <div class="flex items-center gap-3 pt-2">
            <div
              class="h-10 w-10 rounded-full bg-muted
                     flex items-center justify-center
                     text-sm font-medium"
            >
              {{ review.initials }}
            </div>

            <div class="text-sm">
              <p class="font-medium">
                {{ review.author }}
              </p>
              <p class="text-xs text-muted-foreground">
                {{ review.time }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- SLIDER CONTROLS (PLACEHOLDER) -->
      <div class="flex items-center justify-center gap-6 mt-16">
        <button
          class="h-10 w-10 rounded-full border
                 flex items-center justify-center"
        >
          ‹
        </button>

        <div class="flex gap-2">
          <span class="h-2 w-6 rounded-full bg-primary"></span>
          <span class="h-2 w-2 rounded-full bg-muted"></span>
          <span class="h-2 w-2 rounded-full bg-muted"></span>
        </div>

        <button
          class="h-10 w-10 rounded-full border
                 flex items-center justify-center"
        >
          ›
        </button>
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
      'Dzięki kartom Verizon moja podróż była bezproblemowa. Zasięg w USA doskonały, a ceny bardzo konkurencyjne.'
  },
  {
    author: 'Łukasz Lukerman',
    initials: 'Ł',
    time: '3 dni temu',
    text:
      'Karty od SimCorner sprawiły, że moja podróż po Stanach była niezwykle udana. Świetny zasięg i transfer danych.'
  },
  {
    author: 'Adam Homa',
    initials: 'A',
    time: '15 dni temu',
    text:
      'Dzięki SimOptions moja podróż po USA była niezwykle udana. Z pewnością skorzystam ponownie!'
  },
  {
    author: 'marco Rdzun77',
    initials: 'M',
    time: '15 dni temu',
    text:
      'Zasięg w USA doskonały, aktywacja szybka. Polecam każdemu podróżnikowi.'
  },
  {
    author: 'Łukasz Lukerman',
    initials: 'Ł',
    time: '3 dni temu',
    text:
      'Świetny produkt i bardzo prosty proces zakupu. Wszystko działało perfekcyjnie.'
  },
  {
    author: 'natan maciej milaszewski',
    initials: 'N',
    time: '15 dni temu',
    text:
      'Karty od Globalesim sprawiły, że podróż była bezstresowa. Transfer danych bez zarzutu.'
  }
]
</script>
