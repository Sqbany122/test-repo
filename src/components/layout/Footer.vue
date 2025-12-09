<template>
  <footer class="mt-24">
    <div class="max-w-screen-xl mx-auto px-4 py-16">
      <!-- TOP ROW -->
      <div
        class="flex flex-col gap-6
               md:flex-row md:items-center md:justify-between"
      >
        <!-- LOGO -->
        <img
          :src="logo"
          alt="KartySimusa"
          class="h-7 w-auto"
        />

        <!-- CONTACT -->
        <div
          class="flex flex-wrap items-center gap-6 text-sm"
        >
          <div class="flex items-center gap-2">
            <span>📞</span>
            <span>+48 123 456 789</span>
          </div>

          <div class="flex items-center gap-2">
            <span>✉️</span>
            <span>kontakt@kartysimusa.pl</span>
          </div>

          <div class="flex items-center gap-2">
            <span>🟢</span>
            <span>WhatsApp</span>
          </div>

          <div class="flex items-center gap-2">
            <span>💬</span>
            <span>Messenger</span>
          </div>
        </div>
      </div>

      <!-- MIDDLE -->
      <div
        class="mt-16 grid gap-10
               md:grid-cols-4"
      >
        <!-- POMOC -->
        <div class="space-y-3 text-sm">
          <h3 class="font-medium">Pomoc</h3>
          <ul class="space-y-2">
            <li>FAQ</li>
            <li>Akademia Pana Kajetana</li>
            <li>Sprawdź kompatybilność</li>
            <li>Mapa zasięgu</li>
          </ul>
        </div>

        <!-- ZAKUPY -->
        <div class="space-y-3 text-sm">
          <h3 class="font-medium">Zakupy</h3>
          <ul class="space-y-2">
            <li>Sklep</li>
            <li>Promocje</li>
            <li>Polityka rabatowa</li>
            <li>Szybkie doładowanie</li>
          </ul>
        </div>

        <!-- INFORMACJE -->
        <div class="space-y-3 text-sm">
          <h3 class="font-medium">Informacje</h3>
          <ul class="space-y-2">
            <li>Opinie klientów</li>
            <li>Regulamin</li>
            <li>Polityka prywatności</li>
            <li>Zwroty i reklamacje</li>
          </ul>
        </div>

        <!-- PAYMENTS -->
        <div class="space-y-6 text-sm">
          <div class="space-y-3">
            <h3 class="font-medium">Bezpieczne płatności od:</h3>
            <div class="flex items-center gap-3">
              <div class="h-8 w-14 rounded bg-muted" />
              <div class="h-8 w-14 rounded bg-muted" />
              <div class="h-8 w-14 rounded bg-muted" />
            </div>
          </div>

          <div class="space-y-3">
            <h3 class="font-medium">Karty dostarcza:</h3>
            <div class="h-8 w-14 rounded bg-muted" />
          </div>
        </div>
      </div>

      <!-- BOTTOM -->
      <div
        class="mt-16 pt-6 border-t text-xs
               flex items-center justify-between"
      >
        <span>© 2025 KartySIMusa.pl. Wszelkie prawa zastrzeżone.</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import logo from '@/assets/images/logo.png'
</script>
