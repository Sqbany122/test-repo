<template>
  <UCard class="flex flex-col h-full gap-6 rounded-xl cursor-pointer hover:shadow-lg transition-shadow"
    @click="goToProduct">
    <div class="px-6 pt-6 flex-1">
      <div class="flex items-start justify-between mb-3">
        <div class="flex-1">
          <h3 class="mb-1 text-black">{{ product.name }}</h3>
          <div class="flex items-center gap-2">
            <UBadge>{{ product.type }}</UBadge>
            <span v-if="product.additionalType" class="text-xs text-muted-foreground">+ dostępna {{
              product.additionalType }}</span>
          </div>
        </div>
      </div>
      <div class="space-y-2 mb-4">
        <!-- Location -->
        <div class="flex items-center gap-2 text-sm">
          <MapPin class="size-4 text-muted-foreground" />
          <span class="text-black">{{ product.location }}</span>
        </div>

        <!-- Duration -->
        <div class="flex items-center gap-2 text-sm">
          <Calendar class="size-4 text-muted-foreground" />
          <span class="text-black">{{ product.duration }}</span>
        </div>

        <!-- Data Amount -->
        <div class="flex items-center gap-2 text-sm">
          <Signal class="size-4 text-muted-foreground" />
          <span class="text-black">{{ product.dataAmount }} GB</span>
        </div>

        <!-- Coverage -->
        <div class="flex items-center gap-2 text-sm">
          <Radio class="size-4 text-muted-foreground" />
          <span class="text-black">{{ product.coverage }}</span>
        </div>
        <!-- Function -->
        <div v-if="product.function" class="flex items-center gap-2 text-sm">
          <Wifi class="size-4 text-muted-foreground" />
          <span class="text-black">{{ product.function }}</span>
        </div>
      </div>
      <div v-if="product.tags && product.tags.length" class="flex flex-wrap gap-1 mb-4">
        <span v-for="(tag, index) in product.tags" :key="index" data-slot="badge"
          class="inline-flex items-center justify-center rounded-md border px-2 py-0.5 font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground text-xs">
          {{ tag }}
        </span>
      </div>

      <!-- Operator Info -->
      <p class="text-xs text-muted-foreground">
        {{ $t('productsCollection.productsList.operator', { operator: product.operator }) }}
      </p>
    </div>
    <template #footer>
      <div class="flex items-center justify-between py-2">
        <div>
          <p class="text-2xl font-semibold text-black">{{ product.price }} zł</p>
        </div>
        <UButton @click.stop="handleAddToCart" size="md">
          {{ $t('productsCollection.productsList.addToCart') }}
        </UButton>
      </div>
    </template>
  </UCard>
</template>

<script setup>
import { defineProps, ref } from 'vue'
import { MapPin, Calendar, Signal, Radio, Wifi } from 'lucide-vue-next'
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
