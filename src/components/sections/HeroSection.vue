<template>
  <section
    class="
      relative overflow-hidden
      -mt-[88px]
      bg-[linear-gradient(180deg,#F4F6FB_0%,#FFFFFF_55%,#F6F8FC_100%)]
      before:absolute before:inset-0
      before:bg-[repeating-linear-gradient(-25deg,rgba(28,51,127,0.06)_0px,rgba(28,51,127,0.06)_1px,transparent_1px,transparent_48px)]
      before:pointer-events-none
    "
  >
    <div
      class="relative z-10
             max-w-screen-xl mx-auto px-4
             pt-[112px] pb-16
             grid gap-16
             md:grid-cols-2 md:items-center"
    >
      <!-- LEFT -->
      <div class="space-y-8">
        <h1
          class="font-onest text-[48px] font-[700] leading-[1.2] text-[#1C337F]"
        >
          <span class="block">Szybki wybór.</span>
          <span class="block">Prosta aktywacja.</span>
          <span class="block">Zero stresu.</span>
        </h1>

        <div
          class="max-w-md p-[32px] rounded-[32px]
                 bg-[linear-gradient(135deg,#4F64A8_0%,#2B428F_45%,#1E3578_100%)]
                 text-white
                 shadow-[0_24px_64px_rgba(28,51,127,0.45)]
                 space-y-[16px]"
        >
          <h2 class="font-onest text-[28px] font-[700] leading-[35px]">
            Prosty konfigurator
          </h2>

          <p class="font-onest text-[16px] leading-[24px] text-white/80">
            Dobierz kartę SIM w kilku krokach, a my zadbamy o to,
            abyś dostał dokładnie to, czego potrzebujesz – wygodnie
            i w dobrej cenie.
          </p>

          <UButton
            class="mt-[8px] w-full h-[48px] rounded-full
                   flex items-center justify-center
                   bg-[#D9214E] hover:bg-[#C01D47]
                   font-onest text-[16px] font-[700]
                   text-white"
          >
            Rozpocznij
          </UButton>
        </div>

        <div class="flex items-center gap-4 max-w-md">
          <div class="flex-1 h-px bg-[#1C337F]/20" />
          <span class="text-xs font-onest text-[#1C337F]/60">lub</span>
          <div class="flex-1 h-px bg-[#1C337F]/20" />
        </div>

        <!-- ✅ FIXED BUTTON -->
        <div class="max-w-md">
          <UButton
            class="
              w-full h-[48px] rounded-full
              flex items-center justify-center
              border-2 !border-[#1C337F]
              bg-transparent
              font-onest text-[16px] font-[700]
              tracking-[0.01em]
              text-[#1C337F]
              transition-colors
              hover:bg-[#1C337F]
              hover:text-white
            "
          >
            Idź do sklepu
          </UButton>
        </div>
      </div>

      <!-- RIGHT -->
      <div class="relative flex justify-center">
        <div
          class="relative
                 w-[460px] h-[460px]
                 rounded-full overflow-hidden
                 shadow-[0_32px_80px_rgba(0,0,0,0.25)]"

        >
          <img
            src="@/assets/images/hero.jpg"
            alt="Kup kartę SIM"
            class="w-full h-full object-cover"
          />
        </div>

        <div
          class="absolute bottom-[40px] right-[-40px]
                 bg-white rounded-[20px]
                 p-[16px_20px]
                 max-w-[280px]
                 shadow-[0_16px_40px_rgba(0,0,0,0.15)]"
        >
          <p
            class="font-onest text-[20px] font-[700] leading-[26px] text-[#1C337F]"
          >
            Kup teraz, aktywuj kiedy chcesz
          </p>

          <p
            class="mt-[4px] font-onest text-[14px] leading-[21px] text-[#1C337F]/70"
          >
            Bez pośpiechu aktywuj kartę wtedy,
            gdy będzie Ci potrzebna
          </p>
        </div>
      </div>
    </div>

    <!-- SLIDER -->
    <div
      class="absolute bottom-6 left-1/2 -translate-x-1/2
             flex gap-2 z-10"
    >
      <span class="h-2 w-2 rounded-full bg-[#1C337F]/40" />
      <span class="h-2 w-2 rounded-full bg-[#1C337F]" />
      <span class="h-2 w-2 rounded-full bg-[#1C337F]/40" />
    </div>
  </section>
</template>
