<template>
    <div class="flex items-center justify-between mb-3">
        <h4 class="text-black">
            {{ $t('productsCollection.filters.phoneCompatibility') }}
        </h4>
        <Info class="size-4 text-muted-foreground cursor-pointer" />
    </div>
    <UButton variant="outline" class="w-full gap-4" @click="openPhoneCompatibilityModal">
        <Smartphone class="size-4" />
        <span>{{ $t('productsCollection.filters.phoneCompatibility') }}</span>
    </UButton>
</template>

<script setup>
import { Smartphone, Info } from 'lucide-vue-next'
import { ref } from 'vue'

const isPhoneCompatibilityModalOpen = ref(false)

const openPhoneCompatibilityModal = () => {
    console.log('openPhoneCompatibilityModal')
    isPhoneCompatibilityModalOpen.value = true
}
</script>