<template>
  <!-- SECTION BACKGROUND -->
  <section class="py-24 bg-pink-600">
    <div class="max-w-screen-xl mx-auto px-4">
      <!-- INNER PROMO CARD -->
      <div
        class="relative overflow-hidden rounded-3xl
               bg-pink-500"
      >
        <div
          class="grid md:grid-cols-2 gap-12
                 items-center
                 px-8 py-12 md:px-12"
        >
          <!-- LEFT -->
          <div class="space-y-6 max-w-lg text-white">
            <span
              class="inline-block text-xs font-medium
                     bg-lime-300 text-black
                     px-3 py-1 rounded-full"
            >
              Tylko online
            </span>

            <h2 class="text-3xl md:text-4xl font-semibold leading-tight">
              Kup USA Budget 3 GB<br />
              i zyskaj dodatkowe 7 dni za darmo
            </h2>

            <UButton
              size="lg"
              class="rounded-xl px-8 bg-white text-black"
            >
              Sprawdź
            </UButton>
          </div>

          <!-- RIGHT -->
          <div class="relative flex justify-end">
            <div
              class="h-64 w-64 md:h-80 md:w-80
                     rounded-3xl
                     bg-black/20
                     flex items-center justify-center"
            >
              <span class="text-sm text-white/70">
                Promo image
              </span>
            </div>

            <div
              class="absolute top-4 right-4
                     bg-yellow-400 text-black
                     text-xs font-semibold
                     px-3 py-1 rounded-full"
            >
              eSIM
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
