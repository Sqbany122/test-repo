<template>
  <section class="py-32">
    <div
      class="max-w-screen-xl mx-auto px-4
             grid gap-20
             md:grid-cols-2 md:items-center"
    >

      <!-- IMAGE -->
      <div class="flex justify-center">
        <div
          class="w-full max-w-md aspect-[3/4]
                 rounded-[3rem]
                 bg-muted
                 overflow-hidden
                 flex items-center justify-center"
        >
          <span class="text-muted-foreground text-sm">
            About image
          </span>
        </div>
      </div>

      <!-- CONTENT -->
      <div class="space-y-10">

        <!-- TITLE -->
        <h2 class="text-4xl font-semibold leading-tight">
          Dowiedz się więcej o nas
        </h2>

        <!-- ACCORDION -->
        <div class="space-y-4">
          <div
            v-for="item in items"
            :key="item.title"
            class="rounded-2xl border bg-background p-6"
          >
            <div class="flex justify-between items-center">
              <h3 class="font-medium">
                {{ item.title }}
              </h3>
              <span class="text-muted-foreground">▾</span>
            </div>

            <!-- OPEN STATE (static for now) -->
            <p
              v-if="item.open"
              class="mt-4 text-sm text-muted-foreground max-w-xl"
            >
              {{ item.description }}
            </p>
          </div>
        </div>

        <!-- CTA -->
        <UButton variant="outline" class="w-fit">
          Dowiedz się więcej
        </UButton>

      </div>
    </div>
  </section>
</template>

<script setup>
const items = [
  {
    title: 'Wysoka jakość',
    description:
      'Stawiamy na sprawdzone rozwiązania i niezawodne technologie.',
    open: false
  },
  {
    title: 'Szybka dostawa',
    description:
      'Aktywuj swoją kartę wtedy, gdy jej potrzebujesz. Instrukcje otrzymasz e-mailem.',
    open: true
  },
  {
    title: 'Wsparcie 7/7',
    description:
      'Jesteśmy dostępni każdego dnia, aby pomóc w każdej sytuacji.',
    open: false
  },
  {
    title: 'Konkurencyjne ceny',
    description:
      'Oferujemy jedne z najlepszych cen na rynku.',
    open: false
  },
  {
    title: 'Ciekawe promocje',
    description:
      'Regularnie przygotowujemy promocje i oferty specjalne.',
    open: false
  }
]
</script>
