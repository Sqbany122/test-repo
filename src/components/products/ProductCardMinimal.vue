<template>
    <UCard class="p-4 border ring-0 rounded-lg">
        <div class="flex items-start gap-4">
            <div class="size-16 rounded-lg bg-muted flex items-center justify-center shrink-0">
                <Smartphone class="size-8 text-muted-foreground" />
            </div>
            <div class="flex-1">
                <div class="flex items-start justify-between mb-2">
                    <div>
                        <h4 class="mb-1">{{ product.name }}</h4>
                        <p class="text-sm text-muted-foreground">{{ product.location }} • {{ product.duration }}</p>
                    </div>
                    <UBadge color="neutral" class="text-primary" variant="outline" size="md">
                        {{ product.type }}
                    </UBadge>
                </div>
                <div class="flex items-center justify-between mt-3">
                    <span class="text-xl">{{ product.price }} zł</span>
                    <UButton size="md" class="border-none rounded-md" @click="props.handleAddToCart">
                        Dodaj do koszyka
                    </UButton>
                </div>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { defineProps } from 'vue'
import { Smartphone } from 'lucide-vue-next'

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