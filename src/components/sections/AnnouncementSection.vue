<template>
  <section
    class="
      relative py-40 overflow-hidden
      bg-[linear-gradient(180deg,#F4F6FB_0%,#FFFFFF_55%,#F6F8FC_100%)]
      before:absolute before:inset-0
      before:bg-[repeating-linear-gradient(-25deg,rgba(28,51,127,0.06)_0px,rgba(28,51,127,0.06)_1px,transparent_1px,transparent_48px)]
      before:pointer-events-none
    "
  >
    <!-- DECORATIVE DOTS -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <!-- Top left small gray -->
      <div class="absolute top-20 left-32 w-4 h-4 rounded-full bg-[#C5CAE9] opacity-60"></div>
      <!-- Left middle large gray -->
      <div class="absolute top-1/2 left-48 w-20 h-20 rounded-full bg-[#C5CAE9] opacity-40"></div>
      <!-- Top right small gray -->
      <div class="absolute top-16 right-64 w-5 h-5 rounded-full bg-[#C5CAE9] opacity-50"></div>
      <!-- Right middle small blue -->
      <div class="absolute top-1/3 right-20 w-6 h-6 rounded-full bg-[#3F51B5] opacity-70"></div>
      <!-- Bottom center small gray -->
      <div class="absolute bottom-32 left-1/2 w-4 h-4 rounded-full bg-[#C5CAE9] opacity-50"></div>
      <!-- Bottom right large blue -->
      <div class="absolute bottom-20 right-12 w-16 h-16 rounded-full bg-[#3949AB] opacity-60"></div>
      <!-- White dot on image -->
      <div class="absolute bottom-40 right-96 w-8 h-8 rounded-full bg-white opacity-90"></div>
    </div>
    <div class="relative z-10 max-w-screen-xl mx-auto px-4">
      <!-- CARD -->
      <div
        class="
          relative
          bg-[#D8DDEB]
          rounded-[40px]
          px-10 py-14
          lg:px-16
          min-h-[326px]
          grid gap-16
          lg:grid-cols-2
          items-center
        "
      >
        <!-- LEFT -->
        <div class="max-w-xl space-y-6">
          <h2
            class="
              font-onest
              text-[40px]
              font-[700]
              leading-[1.2]
              text-[#1C337F]
            "
          >
            Oszczędź 20% przy<br />
            pierwszym zamówieniu
          </h2>
          <p class="text-[16px] leading-[24px] text-[#1C337F]/80">
            Użyj kodu <strong>FIRST20</strong> przy finalizacji zamówienia
            i zyskaj zniżkę na karty eSIM do USA i Kanady
          </p>
          <div class="flex flex-wrap gap-4 pt-4">
            <!-- PRIMARY BUTTON -->
            <button
              class="
                h-[48px]
                px-8
                rounded-[20px]
                font-medium
                transition-all
                !bg-[#D9214E] !text-white
                hover:!bg-[#AD1A3E]
                active:!bg-[#971736]
              "
            >
              Skonfiguruj kartę
            </button>
            <!-- OUTLINE BUTTON -->
            <button
              class="
                h-[48px]
                px-8
                rounded-[20px]
                font-medium
                transition-all
                !bg-transparent
                !border-2 !border-[#1C337F]
                !text-[#1C337F]
                hover:!bg-[#1C337F]
                hover:!text-white
              "
            >
              Idź do sklepu
            </button>
          </div>
        </div>
        <!-- RIGHT  IMAGE -->
        <div class="flex justify-end items-center h-full relative">
          <img
            src="@/assets/images/announcement.png"
            alt="Promocja"
            class="
              w-[419px]
              max-w-full
              h-auto
              drop-shadow-[0_32px_80px_rgba(0,0,0,0.25)]
              pointer-events-none
              select-none
              absolute
              top-1/2
              -translate-y-1/2
              right-0
            "
          />
        </div>
      </div>
    </div>
  </section>
</template>
