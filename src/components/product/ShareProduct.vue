<template>
    <UButton size="lg" class="px-3 w-full gap-4" variant="outline" @click="shareProduct">
        <Share2 class="size-5" />
        <span class="text-sm font-semibold">{{ $t('product.shareProduct.shareButton') }}</span>
    </UButton>
</template>

<script setup>
import { Share2 } from 'lucide-vue-next'
</script>