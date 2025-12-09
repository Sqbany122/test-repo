<template>
  <section class="relative py-24">
    <!-- background -->
    <div
      class="absolute inset-0 -z-10
             bg-gradient-to-br from-muted/40 to-background"
    />

    <div class="max-w-screen-xl mx-auto px-4">
      <div
        class="relative
               rounded-[48px]
               bg-muted
               px-16 py-14
               grid gap-16
               lg:grid-cols-2
               items-center"
      >
        <!-- LEFT -->
        <div class="space-y-6 max-w-xl">
          <h2 class="text-3xl md:text-4xl font-semibold leading-tight">
            Oszczędź 20% przy<br />
            pierwszym zamówieniu
          </h2>

          <p class="text-muted-foreground">
            Użyj kodu <strong>FIRST20</strong> przy finalizacji zamówienia
            i zyskaj zniżkę na karty eSIM do USA i Kanady
          </p>

          <div class="flex flex-wrap gap-4 pt-4">
            <UButton>
              Skonfiguruj kartę
            </UButton>

            <UButton variant="outline">
              Idź do sklepu
            </UButton>
          </div>
        </div>

        <!-- RIGHT IMAGE -->
        <div class="relative flex justify-end">
          <div
            class="w-[360px] aspect-[3/4]
                   rounded-[48px]
                   overflow-hidden
                   bg-muted
                   flex items-center justify-center"
          >
            <span class="text-muted-foreground text-sm">
              image
            </span>
          </div>
        </div>

        <!-- decorative dots (opcjonalne) -->
        <span class="absolute bottom-10 right-24 h-4 w-4 rounded-full bg-background" />
      </div>
    </div>
  </section>
</template>
