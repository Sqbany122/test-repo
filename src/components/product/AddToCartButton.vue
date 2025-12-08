<template>
    <UButton @click="props.handleAddToCart" size="xl" class="w-full items-center justify-center">
        <ShoppingCart class="size-5 mr-2" />
        <span class="text-sm font-semibold">{{ $t('product.addToCart') }}</span>
    </UButton>
</template>

<script setup>
import { ShoppingCart } from 'lucide-vue-next'

const props = defineProps({
    product: {
        type: Object,
        required: true
    },
    handleAddToCart: {
        type: Function,
        required: true
    }
})
</script>