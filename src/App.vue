<script setup>
import AnnouncementBar from '@/components/layout/AnnouncementBar.vue'
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
</script>

<template>
  <UApp>
    <div
      class="min-h-screen flex flex-col"
      :class="{ 'bg-muted/70': $route.name === 'checkout' }"
    >
      <AnnouncementBar />
      <Navbar />

      <main class="flex-1">
        <router-view />
      </main>

      <Footer />
    </div>
  </UApp>
</template>

<style>
/* GLOBALNY IMPORT FONTU ONEST */
@import url("https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500;600;700;800&display=swap");

/* GLOBALNE USTAWIENIE FONTU DLA CAŁEJ APLIKACJI */
html, body {
  font-family: 'Onest', sans-serif;
}
</style>
