<template>
  <footer
    class="text-white"
    style="
      background: radial-gradient(
        120% 120% at 0% 0%,
        #243d8f 0%,
        #1b2f6f 40%,
        #15245a 100%
      );
    "
  >
    <div class="max-w-screen-xl mx-auto px-4 py-20">

      <!-- TOP -->
      <div
        class="flex flex-col gap-8
               md:flex-row md:items-center md:justify-between"
      >
        <img :src="logo" alt="KartySimusa" class="h-8" />

        <div class="flex flex-wrap items-center gap-6 text-sm text-white/80">
          <div class="flex items-center gap-2">
            📞 +48 123 456 789
          </div>
          <div class="flex items-center gap-2">
            ✉️ kontakt@kartysimusa.pl
          </div>
          <div class="flex items-center gap-2">
            <span class="font-medium text-white">WhatsApp</span>
            WhatsApp
          </div>
          <div class="flex items-center gap-2">
            <span class="font-medium text-white">Messenger</span>
            Messenger
          </div>
        </div>
      </div>

      <!-- LINKS -->
      <div class="mt-20 grid gap-12 md:grid-cols-4 text-sm">

        <div>
          <h3 class="font-medium mb-4">Pomoc</h3>
          <ul class="space-y-2 text-white/70">
            <li>FAQ</li>
            <li>Akademia Pana Kajetana</li>
            <li>Sprawdź kompatybilność</li>
            <li>Mapa zasięgu</li>
          </ul>
        </div>

        <div>
          <h3 class="font-medium mb-4">Zakupy</h3>
          <ul class="space-y-2 text-white/70">
            <li>Sklep</li>
            <li>Promocje</li>
            <li>Polityka rabatowa</li>
            <li>Szybkie doładowanie</li>
          </ul>
        </div>

        <div>
          <h3 class="font-medium mb-4">Informacje</h3>
          <ul class="space-y-2 text-white/70">
            <li>Opinie klientów</li>
            <li>Regulamin</li>
            <li>Polityka prywatności</li>
            <li>Zwroty i reklamacje</li>
          </ul>
        </div>

        <div class="space-y-8">
          <div>
            <h3 class="font-medium mb-3">
              Bezpieczne płatności od:
            </h3>
            <div class="flex gap-3">
              <div class="h-8 w-14 rounded-xl bg-white" />
              <div class="h-8 w-14 rounded-xl bg-white" />
              <div class="h-8 w-14 rounded-xl bg-white" />
            </div>
          </div>

          <div>
            <h3 class="font-medium mb-3">
              Karty dostarcza:
            </h3>
            <div class="h-8 w-20 rounded-xl bg-white" />
          </div>
        </div>
      </div>

      <!-- BOTTOM -->
      <div class="mt-20 pt-6 border-t border-white/20 text-xs text-white/60">
        © 2025 KartySIMusa.pl. Wszystkie prawa zastrzeżone.
      </div>
    </div>
  </footer>
</template>

<script setup>
import logo from '@/assets/images/logo.png'
</script>
