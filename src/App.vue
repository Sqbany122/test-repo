<script setup>
import AnnouncementBar from '@/components/layout/AnnouncementBar.vue'
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
</script>
<template>
  <UApp class="h-screen">
    <div class="min-h-screen flex flex-col
      bg-[linear-gradient(180deg,#F4F6FB_0%,#FFFFFF_55%,#F6F8FC_100%)]
      before:fixed before:inset-0
      before:bg-[repeating-linear-gradient(-25deg,rgba(28,51,127,0.06)_0px,rgba(28,51,127,0.06)_1px,transparent_1px,transparent_48px)]
      before:pointer-events-none before:z-0
      relative
      " :class="{ 'bg-muted/70': $route.name === 'checkout' }">
      <div class="relative z-10">
        <AnnouncementBar />
        <Navbar />
        <main class="flex-1">
          <router-view />
        </main>
        <Footer />
      </div>
    </div>
  </UApp>
</template>
<style>
/* GLOBALNE USTAWIENIE FONTU DLA CAŁEJ APLIKACJI */
html,
body {
  font-family: 'Onest', sans-serif;
}
</style>
