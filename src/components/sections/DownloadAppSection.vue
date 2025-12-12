<template>
  <section
    class="
      w-full
      min-h-[677px]
      bg-[linear-gradient(135deg,#D1D6E5_0%,#F8F3ED_100%)]
      flex flex-col
      pt-[191px] pr-[56px] pb-[197px] pl-[56px]
      gap-[201px]
    "
  >
    <!-- CENTER CARD -->
    <div class="w-full flex justify-center">

      <div
        class="
          relative flex items-center
          max-w-[1396px] w-full h-[289px]
          bg-[#E8EAF2]
          rounded-[56px]
          shadow-[0_20px_60px_rgba(28,51,127,0.08)]
          px-[48px] py-[48px] pl-[90px]
          gap-[68px]
        "
      >

        <!-- LEFT SIDE -->
        <div class="space-y-8 max-w-lg">
          <h2 class="text-h2 text-[#1C337F] leading-[1.3]">
            Pobierz aplikację<br />
            i łatwo zarządzaj swoimi kartami
          </h2>

          <div class="flex gap-4 flex-wrap">

            <!-- APP STORE BUTTON -->
            <a
              href="#"
              class="
                inline-flex items-center justify-center
                w-[202px] h-[48px]
                bg-black
                rounded-[20px]
                px-[24px] py-[10px]
                transition-all
                hover:shadow-[0_8px_24px_rgba(0,0,0,0.25)]
              "
            >
              <img
                src="@/assets/images/appstore.png"
                alt="Pobierz z App Store"
                class="w-[101px] h-[22px] object-contain"
              />
            </a>

            <!-- GOOGLE PLAY BUTTON  -->
            <a
              href="#"
              class="
                inline-flex items-center justify-center
                w-[202px] h-[48px]
                bg-black
                rounded-[20px]
                px-[24px] py-[10px]
                transition-all
                hover:shadow-[0_8px_24px_rgba(0,0,0,0.25)]
              "
            >
              <img
                src="@/assets/images/googleplay.png"
                alt="Pobierz z Google Play"
                class="w-[107px] h-[22px] object-contain"
              />
            </a>

          </div>
        </div>

        <!-- RIGHT IMAGE -->
        <div class="flex justify-center items-center">
          <img
            src="@/assets/images/download.png"
            alt="Aplikacja mobilna"
            class="h-full object-contain"
          />
        </div>

      </div>
    </div>
  </section>
</template>
