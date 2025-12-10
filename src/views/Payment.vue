<template>
    <div class="min-h-screen bg-muted/30">
        <UContainer class="max-w-screen-md mx-auto px-4">
            <div class="mb-8">
                <GoBackButton class="mb-4" text="Powrót do koszyka" route="/checkout" />
                <h1 class="mb-2">Potwierdzenie płatności</h1>
                <span class="text-muted-foreground">Sprawdź dane i potwierdź płatność</span>
            </div>
            <UCard class="bg-card p-6 sm:p-8 mb-6">
                <div class="flex items-center gap-4 mb-6 pb-6 border-b">
                    <div class="size-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Smartphone class="size-6 text-primary" />
                    </div>
                    <div>
                        <p class="font-medium">BLIK</p>
                        <p class="text-sm text-muted-foreground">Szybka płatność mobilna</p>
                    </div>
                </div>
                <div class="mb-8 text-center">
                    <p class="text-sm text-muted-foreground mb-1">Kwota do zapłaty</p>
                    <p class="text-3xl font-medium">{{ cartFinalTotal.toFixed(2) }} zł</p>
                </div>
                <div class="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <p class="text-sm text-center">Kliknij przycisk poniżej, aby zasymulować dokonanie płatności przez
                        blik</p>
                </div>
                <UButton class="w-full" size="lg" @click="navigateToOrderConfirmation">
                    <span class="text-sm font-semibold">Potwierdź płatność</span>
                </UButton>
            </UCard>
            <div class="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div class="flex items-center gap-2">
                    <Lock class="size-4" />
                    <span>Szyfrowanie SSL</span>
                </div>
                <div class="flex items-center gap-2">
                    <ShieldCheck class="size-4" />
                    <span>Bezpieczna płatność</span>
                </div>
            </div>
        </UContainer>
    </div>
</template>

<script setup>
import { Smartphone, Lock, ShieldCheck } from 'lucide-vue-next'
import { useCartStore } from '@/stores/cart'
import { useCheckoutStore } from '@/stores/checkout'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'

const router = useRouter()
const cartStore = useCartStore()
const { cartFinalTotal } = storeToRefs(cartStore)
const checkoutStore = useCheckoutStore()

const navigateToOrderConfirmation = () => {
    cartStore.clearCart()
    checkoutStore.clearCheckout()

    router.push('/order-confirmation')
}

</script>