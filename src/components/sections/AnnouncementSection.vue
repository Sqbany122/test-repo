<template>
  <section
    class="
      relative py-28 overflow-hidden
      bg-[linear-gradient(180deg,#F4F6FB_0%,#FFFFFF_55%,#F6F8FC_100%)]
      before:absolute before:inset-0
      before:bg-[repeating-linear-gradient(-25deg,rgba(28,51,127,0.06)_0px,rgba(28,51,127,0.06)_1px,transparent_1px,transparent_48px)]
      before:pointer-events-none
    "
  >
    <div class="relative z-10 max-w-screen-xl mx-auto px-4">

      <!-- CARD -->
      <div
        class="
          relative
          bg-[#D8DDEB]
          rounded-[40px]
          px-10 py-14
          lg:px-16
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
            <!-- PRIMARY – PROSTOKĄT -->
            <UButton
              class="
                h-[48px]
                px-8
                rounded-[14px]
                bg-[#D9214E]
                hover:bg-[#C01D47]
                font-onest font-[700]
                text-white
              "
            >
              Skonfiguruj kartę
            </UButton>

            <!-- OUTLINE – PROSTOKĄT, BORDER WYMUSZONY -->
            <UButton
              class="
                h-[48px]
                px-8
                rounded-[14px]
                bg-transparent
                border-2 !border-[#1C337F]
                font-onest font-[700]
                text-[#1C337F]
                hover:bg-[#1C337F]
                hover:text-white
                transition-colors
              "
            >
              Idź do sklepu
            </UButton>
          </div>
        </div>

        <!-- RIGHT IMAGE -->
        <div class="flex justify-end">
          <img
            :src="announcementImage"
            alt="Promocja"
            class="
              w-[360px]
              max-w-full
              h-auto
              drop-shadow-[0_32px_80px_rgba(0,0,0,0.25)]
              pointer-events-none
              select-none
            "
          />
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import announcementImage from '@/assets/images/announcement.png'
</script>
