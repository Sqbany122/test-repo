<template>
  <section
    class="relative py-24 overflow-hidden
           bg-[linear-gradient(135deg,#D1D6E5_0%,#F8F3ED_100%)]"
  >
    <div class="max-w-screen-xl mx-auto px-4">
      <div
        class="
          relative
          rounded-[40px]
          bg-[#E9ECF2]
          px-12 py-16
          md:px-20 md:py-20
          grid gap-16
          md:grid-cols-2
          md:items-center
        "
      >
        <!-- LEFT -->
        <div class="space-y-10 max-w-lg">
          <h2
            class="
              font-onest
              text-[40px]
              font-[700]
              leading-[1.2]
              text-[#1C337F]
            "
          >
            Pobierz aplikację<br />
            i łatwo zarządzaj swoimi kartami
          </h2>

          <div class="flex gap-4 flex-wrap">
            <!-- App Store -->
            <a
              href="#"
              class="
                h-[52px]
                px-6
                rounded-[14px]
                bg-black
                text-white
                border border-black
                flex items-center gap-3
                text-sm font-[500]
                transition-colors
                hover:bg-white
                hover:text-black
              "
            >
              <span class="text-lg"></span>
              App Store
            </a>

            <!-- Google Play -->
            <a
              href="#"
              class="
                h-[52px]
                px-6
                rounded-[14px]
                bg-black
                text-white
                border border-black
                flex items-center gap-3
                text-sm font-[500]
                transition-colors
                hover:bg-white
                hover:text-black
              "
            >
              <span class="text-lg">▶</span>
              Google Play
            </a>
          </div>
        </div>

        <!-- RIGHT IMAGE -->
        <div class="relative flex justify-center md:justify-end">
          <div
            class="
              w-[360px] h-[360px]
              rounded-full
              overflow-hidden
              shadow-[0_32px_80px_rgba(0,0,0,0.25)]
              bg-white
            "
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
