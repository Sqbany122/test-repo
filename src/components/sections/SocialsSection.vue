<template>
  <section class="py-24">
    <div class="max-w-screen-xl mx-auto px-4 space-y-16">
      <!-- TITLE -->
      <h2
        class="
          text-center
          font-onest
          text-[40px]
          font-[700]
          text-[#1C337F]
        "
      >
        Odwiedź nasze social media
      </h2>
      <!-- GRID -->
      <div
        class="
          grid gap-6
          grid-cols-2
          md:grid-cols-3
          lg:grid-cols-5
        "
      >
        <div
          v-for="(img, i) in socials"
          :key="i"
          class="
            aspect-square
            rounded-[28px]
            overflow-hidden
            bg-[#EEF1F7]
            transition-shadow duration-300
            hover:shadow-[0_12px_32px_rgba(28,51,127,0.15)]
            cursor-pointer
          "
        >
          <img
            :src="img"
            alt="Social media post"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
      <!-- SOCIAL  LINKS -->
      <div class="pt-8 space-y-4 text-center">
        <p
          class="
            font-onest
            font-[600]
            text-[#1C337F]
          "
        >
          Znajdziesz nas tutaj:
        </p>
        <div class="flex justify-center gap-6">
          <!-- Facebook -->
          <a
            href="#"
            class="
              text-[#1C337F]
              hover:opacity-70
              transition
            "
            aria-label="Facebook"
          >
            <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M22 12a10 10 0 1 0-11.56 9.88v-7h-2.6V12h2.6V9.8c0-2.57 1.53-4 3.86-4 1.12 0 2.3.2 2.3.2v2.53h-1.3c-1.28 0-1.68.8-1.68 1.6V12h2.86l-.46 2.88h-2.4v7A10 10 0 0 0 22 12z"
              />
            </svg>
          </a>
          <!-- Instagram -->
          <a
            href="#"
            class="
              text-[#1C337F]
              hover:opacity-70
              transition
            "
            aria-label="Instagram"
          >
            <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10zm-5 3.5A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5zm0 7.4A2.9 2.9 0 1 1 14.9 12 2.9 2.9 0 0 1 12 14.9zM17.8 6.2a1 1 0 1 0 1 1 1 1 0 0 0-1-1z"
              />
            </svg>
          </a>
          <!-- X / Twitter -->
          <a
            href="#"
            class="
              text-[#1C337F]
              hover:opacity-70
              transition
            "
            aria-label="X"
          >
            <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.8-6-5.2 6H2l7.3-8.4L1 2h6.3l4.4 5.4L18.9 2z"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import social1 from '@/assets/images/social-1.jpg'
import social2 from '@/assets/images/social-2.jpg'
import social3 from '@/assets/images/social-3.jpg'
import social4 from '@/assets/images/social-4.jpg'
import social5 from '@/assets/images/social-5.jpg'

const socials = [
  social1,
  social2,
  social3,
  social4,
  social5
]
</script>
