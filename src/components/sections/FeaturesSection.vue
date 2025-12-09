<template>
  <section class="py-12 pb-24">
    <div class="max-w-screen-xl mx-auto px-4">
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="feature in features"
          :key="feature.title"
          class="p-6 rounded-2xl
                 bg-background
                 border
                 shadow-sm
                 space-y-4"
        >
          <!-- ICON -->
          <div
            class="h-10 w-10 rounded-full
                   bg-muted/70
                   flex items-center justify-center"
          >
            <span class="text-xs">icon</span>
          </div>

          <!-- TITLE -->
          <h3 class="text-lg font-medium leading-snug">
            {{ feature.title }}
          </h3>

          <!-- DESCRIPTION -->
          <p class="text-sm text-muted-foreground">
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
    title: 'Szybka aktywacja',
    description: 'Aktywuj kartę w kilka minut, bez formalności.'
  },
  {
    title: 'Pełna kontrola',
    description: 'Zarządzaj pakietem i zużyciem danych online.'
  },
  {
    title: 'Działanie za granicą',
    description: 'Korzystaj z internetu w wielu krajach na świecie.'
  },
  {
    title: 'Bezpieczne płatności',
    description: 'Płać szybko i bezpiecznie, bez ukrytych kosztów.'
  }
]
</script>
