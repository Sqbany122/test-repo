<template>
  <section
    class="
      relative overflow-hidden
      py-28
      bg-[linear-gradient(180deg,#E8EAF2_0%,#FFFFFF_100%)]
      before:absolute before:inset-0
      before:bg-[repeating-linear-gradient(-25deg,rgba(28,51,127,0.06)_0px,rgba(28,51,127,0.06)_1px,transparent_1px,transparent_48px)]
      before:pointer-events-none
    "
  >
    <div
      class="
        relative z-10
        max-w-screen-xl mx-auto px-4
        grid gap-20
        lg:grid-cols-[1fr_3fr]
      "
    >
      <!-- LEFT -->
      <div class="flex flex-col justify-center max-w-sm">
        <h2
          class="font-onest text-[40px] font-[700] leading-[1.2] text-[#1C337F]"
        >
          Podróżuj z niezawodnym<br />
          wsparciem w pakiecie
        </h2>

        <p class="mt-8 text-[16px] leading-[26px] text-black">
          Pozostań w kontakcie podczas podróży po USA
          i całym świecie.
          <br />
          Proste, szybkie i niezawodne.
        </p>
      </div>

      <!-- RIGHT -->
      <div class="grid gap-16 grid-cols-1 md:grid-cols-3">
        <!-- ITEM 1 -->
        <div class="flex flex-col items-center text-center h-full">
          <!-- IMAGE WITH AURA -->
          <div class="relative mb-8 w-[280px] h-[280px]">
            <div
              class="absolute inset-0 rounded-full bg-[#E9ECF4]"
            />
            <img
              src="@/assets/images/travel-1.png"
              alt=""
              class="relative z-10 w-full h-full object-contain"
            />
          </div>

          <h3
            class="font-onest text-[21px] font-[700] text-[#1C337F]"
          >
            Sprawdź kompatybilność
          </h3>

          <p
            class="mt-5 text-sm text-black max-w-[260px] flex-1"
          >
            Upewnij się, że Twój telefon obsługuje
            eSIM lub kartę SIM
          </p>

          <button
            class="
              mt-8
              h-[46px] px-8
              rounded-[14px]
              font-medium
              transition-all
              !bg-[#1C337F] !text-white
              !border-2 !border-[#1C337F]
              hover:!bg-transparent hover:!text-[#1C337F] hover:!border-[#1C337F]
            "
          >
            Sprawdź telefon
          </button>
        </div>

        <!-- ITEM 2 -->
        <div class="flex flex-col items-center text-center h-full">
          <div class="relative mb-8 w-[280px] h-[280px]">
            <div
              class="absolute inset-0 rounded-full bg-[#E9ECF4]"
            />
            <img
              src="@/assets/images/travel-2.png"
              alt=""
              class="relative z-10 w-full h-full object-contain"
            />
          </div>

          <h3
            class="font-onest text-[21px] font-[700] text-[#1C337F]"
          >
            Mapa zasięgu
          </h3>

          <p
            class="mt-5 text-sm text-black max-w-[260px] flex-1"
          >
            Sprawdź zasięg operatorów
            w wybranej lokalizacji
          </p>

          <button
            class="
              mt-8
              h-[46px] px-8
              rounded-[14px]
              font-medium
              transition-all
              !bg-[#1C337F] !text-white
              !border-2 !border-[#1C337F]
              hover:!bg-transparent hover:!text-[#1C337F] hover:!border-[#1C337F]
            "
          >
            Eksploruj mapę
          </button>
        </div>

        <!-- ITEM  3 -->
        <div class="flex flex-col items-center text-center h-full">
          <div class="relative mb-8 w-[280px] h-[280px]">
            <div
              class="absolute inset-0 rounded-full bg-[#E9ECF4]"
            />
            <img
              src="@/assets/images/travel-3.png"
              alt=""
              class="relative z-10 w-full h-full object-contain"
            />
          </div>

          <h3
            class="font-onest text-[21px] font-[700] text-[#1C337F]"
          >
            Doładuj numer
          </h3>

          <p
            class="mt-5 text-sm text-black max-w-[260px] flex-1"
          >
            Przedłuż lub doładuj istniejący
            numer amerykański
          </p>

          <button
            class="
              mt-8
              h-[46px] px-8
              rounded-[14px]
              font-medium
              transition-all
              !bg-[#1C337F] !text-white
              !border-2 !border-[#1C337F]
              hover:!bg-transparent hover:!text-[#1C337F] hover:!border-[#1C337F]
            "
          >
            Doładuj numer
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
