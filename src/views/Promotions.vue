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
        <UCard class="mt-12 bg-muted/50">
            <div class="pb-6 p-8">
                <h2 class="mb-4 text-center">Jak skorzystać z promocji?</h2>
                <div class="grid md:grid-cols-3 gap-6 mt-8">
                    <div class="text-center">
                        <div
                            class="inline-flex items-center justify-center size-12 rounded-full bg-primary text-primary-foreground mb-3">
                            1</div>
                        <h4 class="mb-2">Wybierz produkty</h4>
                        <p class="text-sm text-muted-foreground">Dodaj karty SIM do koszyka ze strony sklepu</p>
                    </div>
                    <div class="text-center">
                        <div
                            class="inline-flex items-center justify-center size-12 rounded-full bg-primary text-primary-foreground mb-3">
                            2</div>
                        <h4 class="mb-2">Wpisz kod</h4>
                        <p class="text-sm text-muted-foreground">Wprowadź kod promocyjny w koszyku lub przy kasie</p>
                    </div>
                    <div class="text-center">
                        <div
                            class="inline-flex items-center justify-center size-12 rounded-full bg-primary text-primary-foreground mb-3">
                            3</div>
                        <h4 class="mb-2">Zyskaj rabat</h4>
                        <p class="text-sm text-muted-foreground">Rabat zostanie automatycznie naliczony</p>
                    </div>
                </div>
            </div>
        </UCard>
        <div class="text-center mt-12">
            <h2 class="mb-4">Gotowy do zakupów?</h2>
            <p class="text-muted-foreground mb-6">Sprawdź naszą pełną ofertę kart SIM i eSIM</p>
            <div class="flex gap-4 justify-center flex-wrap">
                <UButton size="md" class="rounded-md" @click="navigateToProductsCollection">
                    <ShoppingCart class="size-4 mr-2" />
                    Przejdź do sklepu
                </UButton>
                <UButton size="md" variant="outline" class="rounded-md" @click="navigateToConfigurator">
                    Użyj konfiguratora
                </UButton>
            </div>
        </div>
    </UContainer>
</template>

<script setup>
import { Percent, Sparkles, Clock, Zap, ShoppingCart } from 'lucide-vue-next'
import SpecialPromotionBox from '@/components/promotions/SpecialPromotionBox.vue'
import { usePromotionsQuery } from '@/services/promotions/usePromotionsQuery'
import { useRouter } from 'vue-router'

const router = useRouter()

const { data: promotions, isLoading, isError } = usePromotionsQuery()

const navigateToProductsCollection = () => {
    router.push('/products')
}

const navigateToConfigurator = () => {
    router.push('/configurator')
}
</script>