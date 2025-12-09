<template>
  <section class="relative">
    <div
      class="max-w-screen-xl mx-auto px-4
             pt-24 pb-12
             grid gap-16
             md:grid-cols-2 md:items-center"
    >
      <!-- LEFT -->
      <div class="space-y-8">
        <!-- HEADLINE -->
        <h1 class="text-4xl md:text-5xl font-semibold leading-tight">
          <span>Szybki wybór.</span><br />
          <span>Prosta aktywacja.</span><br />
          <span>Zero stresu.</span>
        </h1>

        <!-- CONFIG CARD -->
        <div class="max-w-md p-6 rounded-2xl border space-y-4">
          <h2 class="text-lg font-medium">
            Prosty konfigurator
          </h2>

          <p class="text-sm text-muted-foreground">
            Dobierz kartę SIM w kilku krokach, a my zadbamy o to,
            abyś dostał dokładnie to, czego potrzebujesz.
          </p>

          <UButton class="w-full">
            Rozpocznij
          </UButton>
        </div>

        <!-- OR -->
        <div class="flex items-center gap-4 max-w-md">
          <div class="flex-1 h-px bg-border" />
          <span class="text-xs text-muted-foreground">lub</span>
          <div class="flex-1 h-px bg-border" />
        </div>

        <!-- SECONDARY CTA -->
        <UButton variant="outline">
          Idź do sklepu
        </UButton>
      </div>

      <!-- RIGHT -->
      <div class="relative flex justify-center">
        <div
          class="aspect-square
                 w-full max-w-[420px]
                 rounded-full bg-muted
                 flex items-center justify-center"
        >
          <span class="text-sm text-muted-foreground">
            Hero image
          </span>
        </div>

        <div
          class="absolute bottom-6 right-0
                 bg-background border rounded-xl
                 p-3 text-sm max-w-xs"
        >
          Kup teraz, aktywuj kiedy chcesz
        </div>
      </div>
    </div>

    <!-- SLIDER INDICATOR (PLACEHOLDER) -->
    <div
      class="absolute bottom-6 left-1/2 -translate-x-1/2
             flex gap-2"
    >
      <span class="h-2 w-2 rounded-full bg-muted-foreground/40"></span>
      <span class="h-2 w-2 rounded-full bg-muted-foreground"></span>
      <span class="h-2 w-2 rounded-full bg-muted-foreground/40"></span>
    </div>
  </section>
</template>
