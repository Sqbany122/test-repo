<template>
    <UCard class="p-6">
        <div
            class="inline-flex items-center justify-center size-12 rounded-lg bg-linear-to-br from-purple-500 to-pink-500 mb-4">
            <Gift class="size-6 text-white" />
        </div>
        <div class="flex items-start justify-between gap-2 mb-3">
            <h3 class="flex-1">{{ promotion.name }}</h3>
            <UBadge color="neutral" class="bg-muted/50 font-semibold text-primary" size="md">
                {{ promotion.discount }}%
            </UBadge>
        </div>
        <p class="text-sm text-muted-foreground mb-4">{{ promotion.description }}</p>
        <div class="bg-muted rounded-lg px-3 py-2 mb-4">
            <p class="text-xs text-muted-foreground mb-1">Kod promocyjny</p>
            <p class="text-lg tracking-wider">{{ promotion.code }}</p>
        </div>
        <div class="flex items-center gap-2 text-xs text-muted-foreground mb-4">
            <Clock class="size-3" />
            Ważne do: {{ promotion.endDate }}
        </div>
        <div class="flex flex-row gap-2">
            <UButton size="sm" variant="outline" class="w-full gap-2" @click="copyCode">
                <Tag class="size-4" />
                <span class="text-sm font-semibold">Skopiuj</span>
            </UButton>
            <UButton size="sm" class="w-full" @click="applyCode">
                <span class="text-sm font-semibold">Zastosuj</span>
            </UButton>
        </div>
    </UCard>
</template>

<script setup>
import { defineProps } from 'vue'
import { Gift, Clock, Tag } from 'lucide-vue-next'
import { useAppToast } from '@/composables/useAppToast'
import { useCartStore } from '@/stores/cart'

const { showInfoToast } = useAppToast()
const cartStore = useCartStore()

const props = defineProps({
    promotion: {
        type: Object,
        required: true
    }
})

const copyCode = () => {
    navigator.clipboard.writeText(props.promotion.code)
    showInfoToast(`Kod ${props.promotion.code} został skopiowany!`, 'Wklej go podczas finalizacji zamówienia')
}

const applyCode = () => {
    cartStore.setPromoCode(props.promotion.code)
    showInfoToast(`Kod ${props.promotion.code} został zastosowany!`, 'Rabat zostanie naliczony w koszyku')
}
</script>