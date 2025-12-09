<template>
  <section class="py-24">
    <div class="max-w-screen-xl mx-auto px-4">
      <div
        class="rounded-[3rem]
               bg-muted
               px-10 py-16
               grid gap-12
               md:grid-cols-2
               md:items-center"
      >
        <!-- LEFT -->
        <div class="space-y-8 max-w-md">
          <h2 class="text-3xl md:text-4xl font-semibold leading-tight">
            Pobierz aplikację<br />
            i łatwo zarządzaj swoimi kartami
          </h2>

          <div class="flex gap-4 flex-wrap">
            <button
              class="h-12 px-6 rounded-full
                     bg-black text-white
                     flex items-center gap-2 text-sm"
            >
              <span></span>
              App Store
            </button>

            <button
              class="h-12 px-6 rounded-full
                     bg-black text-white
                     flex items-center gap-2 text-sm"
            >
              ▶
              Google Play
            </button>
          </div>
        </div>

        <!-- RIGHT -->
        <div class="flex justify-center md:justify-end">
          <div
            class="aspect-square w-80
                   rounded-full overflow-hidden
                   bg-muted"
          >
            <img
              src="@/assets/images/app-download.jpg"
              alt="Aplikacja mobilna"
              class="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
