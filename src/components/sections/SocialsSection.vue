<template>
  <section class="py-24">
    <div class="max-w-screen-xl mx-auto px-4 space-y-16">

      <!-- HEADER -->
      <h2 class="text-center text-3xl md:text-4xl font-semibold">
        Odwiedź nasze social media
      </h2>

      <!-- IMAGES GRID -->
      <div
        class="grid gap-6
               sm:grid-cols-2
               md:grid-cols-3
               lg:grid-cols-5"
      >
        <div
          v-for="index in 5"
          :key="index"
          class="aspect-square
                 rounded-3xl
                 overflow-hidden
                 bg-muted"
        >
          <!-- IMAGE PLACEHOLDER -->
          <img
            src="https://via.placeholder.com/400x500"
            alt="Social media post"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

    </div>
  </section>
</template>
