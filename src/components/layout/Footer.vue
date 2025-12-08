<template>
  <footer class="bg-muted mt-20 border-t">
    <div class="max-w-screen-xl mx-auto px-4 py-12">
      <!-- Logo -->
      <div class="mb-8">
        <img src="@/assets/images/logo.png" alt="KartySIMusa.pl" class="h-12 w-auto grayscale brightness-0">
      </div>

      <!-- Footer Columns -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Contact Column -->
        <div>
          <h3 class="mb-4 text-black">{{ $t('footer.contact.title') }}</h3>
          <div class="space-y-3">
            <a href="#"
              class="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Phone class="size-4" />
              {{ $t('footer.contact.phone') }}
            </a>
            <a href="#"
              class="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Mail class="size-4" />
              kontakt@kartysimusa.pl
            </a>
            <div class="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin class="size-4" />
              {{ $t('footer.contact.location') }}
            </div>
          </div>
        </div>

        <!-- Help Column -->
        <div>
          <h3 class="mb-4 text-black">{{ $t('footer.help.title') }}</h3>
          <ul class="space-y-2">
            <li>
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ $t('footer.help.faq') }}
              </a>
            </li>
            <li>
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ $t('footer.help.academy') }}
              </a>
            </li>
            <li>
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ $t('footer.help.compatibility') }}
              </a>
            </li>
            <li>
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ $t('footer.help.coverageMap') }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Shopping Column -->
        <div>
          <h3 class="mb-4 text-black">{{ $t('footer.shopping.title') }}</h3>
          <ul class="space-y-2">
            <li>
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ $t('footer.shopping.shop') }}
              </a>
            </li>
            <li>
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ $t('footer.shopping.promotions') }}
              </a>
            </li>
            <li>
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ $t('footer.shopping.discountPolicy') }}
              </a>
            </li>
            <li>
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ $t('footer.shopping.quickTopup') }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Information Column -->
        <div>
          <h3 class="mb-4 text-black">{{ $t('footer.information.title') }}</h3>
          <ul class="space-y-2">
            <li>
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ $t('footer.information.reviews') }}
              </a>
            </li>
            <li>
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ $t('footer.information.terms') }}
              </a>
            </li>
            <li>
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ $t('footer.information.privacy') }}
              </a>
            </li>
            <li>
              <a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {{ $t('footer.information.returns') }}
              </a>
            </li>
          </ul>

          <!-- Social Media Icons -->
          <div class="flex gap-3 mt-6">
            <a href="#" class="text-muted-foreground hover:text-foreground transition-colors" aria-label="Facebook">
              <Facebook class="size-5" />
            </a>
            <a href="#" class="text-muted-foreground hover:text-foreground transition-colors" aria-label="Instagram">
              <Instagram class="size-5" />
            </a>
            <a href="#" class="text-muted-foreground hover:text-foreground transition-colors" aria-label="Twitter">
              <Twitter class="size-5" />
            </a>
          </div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
        <p>{{ $t('footer.copyright') }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from 'lucide-vue-next'
</script>

<style scoped></style>
