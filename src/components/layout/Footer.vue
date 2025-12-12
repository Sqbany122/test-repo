<template>
  <footer
    class="text-white"
    style="background: linear-gradient(180deg, #495B98 0%, #192D72 100%);"
  >
    <div class="max-w-[1920px] mx-auto px-[264px] py-16 space-y-12">
      <!-- TOP -->
      <div
        class="flex flex-col gap-8
               md:flex-row md:items-center md:justify-between"
      >
        <img src="@/assets/images/logo-white.png" alt="KartySimusa" class="h-8" />
        <div class="flex flex-wrap items-center gap-6 text-sm text-white/80">
          <div class="flex items-center gap-2">
            📞 +48 123 456 789
          </div>
          <div class="flex items-center gap-2">
            ✉️ kontakt@kartysimusa.pl
          </div>
          <a href="#" class="flex items-center gap-2 hover:text-white transition-colors">
            <img src="@/assets/images/whatsapp.png" alt="WhatsApp" class="h-5 w-5" />
            <span class="font-medium text-white">WhatsApp</span>
          </a>
          <a href="#" class="flex items-center gap-2 hover:text-white transition-colors">
            <img src="@/assets/images/messenger.png" alt="Messenger" class="h-5 w-5" />
            <span class="font-medium text-white">Messenger</span>
          </a>
        </div>
      </div>

      <!-- LINKS -->
      <div class="grid gap-12 md:grid-cols-4 text-sm">
        <div>
          <h3 class="font-medium mb-4">Pomoc</h3>
          <ul class="space-y-2 text-white/70">
            <li><a href="#" class="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Akademia Pana Kajetana</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Sprawdź kompatybilność</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Mapa zasięgu</a></li>
          </ul>
        </div>
        <div>
          <h3 class="font-medium mb-4">Zakupy</h3>
          <ul class="space-y-2 text-white/70">
            <li><a href="#" class="hover:text-white transition-colors">Sklep</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Promocje</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Polityka rabatowa</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Szybkie doładowanie</a></li>
          </ul>
        </div>
        <div>
          <h3 class="font-medium mb-4">Informacje</h3>
          <ul class="space-y-2 text-white/70">
            <li><a href="#" class="hover:text-white transition-colors">Opinie klientów</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Regulamin</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Polityka prywatności</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Zwroty i reklamacje</a></li>
          </ul>
        </div>
        <div class="space-y-8">
          <div>
            <h3 class="font-medium mb-3">
              Bezpieczne płatności od:
            </h3>
            <div class="flex gap-3">
              <img src="@/assets/images/visa.png" alt="Visa" class="h-8 w-auto" />
              <img src="@/assets/images/gpay.png" alt="Google Pay" class="h-8 w-auto" />
              <img src="@/assets/images/blik.png" alt="Blik" class="h-8 w-auto" />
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
      <div class="pt-6 border-t border-white text-xs text-white/60">
        © 2025 KartySIMusa.pl. Wszystkie prawa zastrzeżone.
      </div>
    </div>
  </footer>
</template>
