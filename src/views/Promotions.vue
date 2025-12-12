<template>
    <UContainer class="max-w-screen-xl mx-auto px-4">
        <div class="text-center mb-12">
            <div class="inline-flex items-center justify-center size-16 rounded-full bg-primary/10 mb-4">
                <Percent class="size-8 text-primary" />
            </div>
            <h1 class="mb-4">Aktualne promocje</h1>
            <p class="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">Skorzystaj z naszych specjalnych ofert i
                zaoszczędź na kartach SIM do USA</p>
        </div>
        <div class="mb-8">
            <SpecialPromotionBox />
        </div>
        <div v-if="!isLoading && !isError" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PromotionBox v-for="promotion in promotions" :key="promotion.id" :promotion="promotion" />
        </div>
    </UContainer>
</template>

<script setup>
import { Percent, Sparkles, Clock, Zap } from 'lucide-vue-next'
import SpecialPromotionBox from '@/components/promotions/SpecialPromotionBox.vue'
import { usePromotionsQuery } from '@/services/promotions/usePromotionsQuery'

const { data: promotions, isLoading, isError } = usePromotionsQuery()
</script>