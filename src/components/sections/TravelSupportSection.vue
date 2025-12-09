<template>
  <section class="py-32">
    <div
      class="max-w-screen-xl mx-auto px-4
             grid gap-16
             lg:grid-cols-2 lg:items-start"
    >
      <!-- LEFT CONTENT -->
      <div class="space-y-6 max-w-md">
        <h2 class="text-4xl font-semibold leading-tight">
          Podróżuj z niezawodnym<br />
          wsparciem w pakiecie
        </h2>

        <p class="text-muted-foreground">
          Pozostań w kontakcie podczas podróży po USA
          i całym świecie. Proste, szybkie i niezawodne.
        </p>
      </div>

      <!-- RIGHT FEATURES -->
      <div class="grid gap-16 md:grid-cols-3">
        <!-- ITEM -->
        <div class="text-center space-y-4">
          <div
            class="mx-auto h-44 w-44
                   rounded-full bg-muted
                   flex items-center justify-center"
          >
            <span class="text-sm text-muted-foreground">
              Image
            </span>
          </div>

          <h3 class="text-lg font-medium">
            Sprawdź kompatybilność
          </h3>

          <p class="text-sm text-muted-foreground">
            Upewnij się, że Twój telefon obsługuje
            eSIM lub kartę SIM
          </p>

          <UButton class="rounded-xl">
            Sprawdź telefon
          </UButton>
        </div>

        <!-- ITEM -->
        <div class="text-center space-y-4">
          <div
            class="mx-auto h-44 w-44
                   rounded-full bg-muted
                   flex items-center justify-center"
          >
            <span class="text-sm text-muted-foreground">
              Image
            </span>
          </div>

          <h3 class="text-lg font-medium">
            Mapa zasięgu
          </h3>

          <p class="text-sm text-muted-foreground">
            Sprawdź zasięg operatorów
            w wybranej lokalizacji
          </p>

          <UButton class="rounded-xl">
            Eksploruj mapę
          </UButton>
        </div>

        <!-- ITEM -->
        <div class="text-center space-y-4">
          <div
            class="mx-auto h-44 w-44
                   rounded-full bg-muted
                   flex items-center justify-center"
          >
            <span class="text-sm text-muted-foreground">
              Image
            </span>
          </div>

          <h3 class="text-lg font-medium">
            Doładuj numer
          </h3>

          <p class="text-sm text-muted-foreground">
            Przedłuż lub doładuj istniejący
            numer amerykański
          </p>

          <UButton class="rounded-xl">
            Doładuj numer
          </UButton>
        </div>
      </div>
    </div>
  </section>
</template>
