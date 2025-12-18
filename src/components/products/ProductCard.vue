<template>
  <UCard class="flex flex-col h-full rounded-[24px] bg-white shadow-[0_0_4px_0_rgba(28,51,127,0.1)] transition-shadow">
    <div class="p-6 flex flex-col gap-5 cursor-pointer h-full" @click="goToProduct">
      <!-- TOP CONTENT -->
      <div class="flex flex-col gap-5">
        <!-- BADGES TOP -->
        <div class="flex items-center gap-2">
          <span class="inline-flex items-center gap-1 px-1.5 py-1 text-[12px] leading-[150%] rounded-lg border border-[#E8EAF2] bg-[#E8EAF2] text-[#1F2937]">
            {{ product.location }}
          </span>
          <span v-if="product.isBestseller" class="inline-flex items-center gap-1 px-1.5 py-1 text-[12px] leading-[150%] rounded-lg !bg-[#FBE8ED] !text-[#D9214E]">
            Bestseller
          </span>
        </div>

        <!-- TITLE -->
        <h3 class="text-[24px] font-bold text-[#1C337F] leading-[130%]">{{ product.name }}</h3>

        <!-- BADGES: eSIM + Operator -->
        <div class="flex items-center gap-3">
          <span class="inline-flex items-center gap-1 px-1 py-1 text-[12px] leading-[150%] rounded-lg border border-[#F8F3ED] bg-[#F8F3ED] text-[#1F2937]">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
              <line x1="12" y1="18" x2="12.01" y2="18"/>
            </svg>
            <span>{{ product.type }}</span>
          </span>
          <div v-if="product.operator" class="flex items-center gap-1.5 text-[12px] leading-[150%]">
            <img v-if="product.operatorLogo" :src="product.operatorLogo" :alt="product.operator" class="h-5">
            <span v-else class="text-[#1F2937]">{{ product.operator }}</span>
          </div>
        </div>

        <!-- ICONS INFO -->
        <div class="bg-[#F9FAFB] rounded-2xl px-4 py-3 space-y-2">
          <!-- Location -->
          <div class="flex items-center gap-3 text-base">
            <svg class="w-5 h-5 text-[#1C337F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span class="text-[#374151] leading-[150%]">{{ product.location }}</span>
          </div>
          <!-- Duration -->
          <div class="flex items-center gap-3 text-base">
            <svg class="w-5 h-5 text-[#1C337F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <span class="text-[#374151] leading-[150%]">{{ product.duration }}</span>
          </div>
          <!-- Data Amount -->
          <div class="flex items-center gap-3 text-base">
            <svg class="w-5 h-5 text-[#1C337F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
            </svg>
            <span class="text-[#374151] leading-[150%]">{{ product.dataAmount }}</span>
          </div>
          <!-- Coverage -->
          <div class="flex items-center gap-3 text-base">
            <svg class="w-5 h-5 text-[#1C337F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            <span class="text-[#374151] leading-[150%]">{{ product.coverage }}</span>
          </div>
          <!-- Function -->
          <div v-if="product.function" class="flex items-center gap-3 text-base">
            <svg class="w-5 h-5 text-[#1C337F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
              <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
              <line x1="12" y1="20" x2="12.01" y2="20"/>
            </svg>
            <span class="text-[#374151] leading-[150%]">{{ product.function }}</span>
          </div>
        </div>
      </div>

      <!-- BOTTOM CONTENT - Zawsze na dole -->
      <div class="mt-auto flex flex-col gap-5">
        <!-- PRICING -->
        <div class="text-right">
          <!-- Old Price (crossed) -->
          <div v-if="product.oldPrice" class="flex items-center justify-end gap-2 mb-1">
            <span class="text-sm text-[#1C337F]/40 line-through">{{ product.oldPrice }} zł</span>
            <span class="text-xs font-semibold text-[#10B981] bg-[#D1FAE5] px-2 py-0.5 rounded">
              Oszczędzasz {{ product.oldPrice - product.price }} zł
            </span>
          </div>
          <!-- Current Price -->
          <p class="text-[24px] font-bold text-[#1C337F] leading-[130%]">{{ product.price }} zł</p>
        </div>

        <!-- BUTTON: Dodaj do koszyka -->
        <UButton
          @click.stop="handleAddToCart"
          size="sm"
          color="primary"
          variant="solid"
          block
        >
          {{ $t('productsCollection.productsList.addToCart') }}
        </UButton>

        <!-- BUTTON: Zobacz szczegóły -->
        <UButton
          @click.stop="goToProduct"
          size="sm"
          color="primary"
          variant="ghost"
          block
        >
          Zobacz szczegóły
        </UButton>
      </div>
    </div>
  </UCard>
</template>

<script setup>
import { defineProps } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'

const router = useRouter()

const goToProduct = () => {
  router.push(`/products/${props.product.id}`)
}

const props = defineProps({
  product: {
    type: Object,
    required: true,
    validator: (value) => {
      return (
        value.name &&
        value.type &&
        value.location &&
        value.duration &&
        value.dataAmount &&
        value.coverage &&
        value.operator &&
        value.price !== undefined
      )
    }
  }
})

const emit = defineEmits(['addToCart'])

const handleAddToCart = async () => {
  await useCartStore().addItem(props.product)
  emit('addToCart', props.product)
}
</script>
