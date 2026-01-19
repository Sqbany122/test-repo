<template>
    <UContainer v-if="cartItemsCount > 0">
        <h1 class="mb-8">{{ $t('cart.title') }}</h1>
        <UPageGrid class="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2 space-y-6">
                <CartProductCard v-for="item in cartItems" :key="item.id" :product="item" />
                <UCard v-if="cartItemsCount === 1" class="p-6 bg-primary/10 rounded-xl">
                    <div class="flex flex-row items-center gap-4">
                        <div
                            class="size-14 rounded-full bg-primary from-primary to-primary/80 flex items-center justify-center shrink-0 shadow-lg">
                            <Gift class="size-6 text-white" />
                        </div>
                        <div class="flex-1">
                            <div class="flex flex-row items-center gap-2 mb-1">
                                <UBadge class="bg-primary text-white font-bold" variant="subtle" size="md">
                                    -10% RABAT
                                </UBadge>
                                <p class="text-xs">• Oferta specjalna</p>
                            </div>
                            <div class="flex flex-col items-start gap-2">
                                <h3>Dobierz jeszcze jedną kartę i zyskaj 10% rabatu!</h3>
                                <p class="text-sm text-muted-foreground">Przy zakupie 2+ kart automatycznie otrzymasz
                                    zniżkę na całe
                                    zamówienie</p>
                            </div>
                        </div>
                        <UButton size="xl" class="rounded-md px-3 py-2 text-sm gap-4"
                            @click="navigateToProductsCollection">
                            <Plus class="size-4" />
                            <span>Dodaj kartę</span>
                        </UButton>
                    </div>
                </UCard>
                <UCard v-else-if="cartItemsCount > 1" class="p-6 bg-green-100 rounded-xl">
                    <div class="flex flex-row items-center gap-4">
                        <div
                            class="size-14 rounded-full bg-green-600 from-green-600 to-green-600/80 flex items-center justify-center shrink-0 shadow-lg">
                            <CircleCheck class="size-8 text-white" />
                        </div>
                        <div class="flex-1">
                            <div class="flex flex-row items-center gap-2 mb-1">
                                <UBadge class="bg-green-600 text-white font-bold" variant="subtle" size="md">
                                    RABAT AKTYWNY
                                </UBadge>
                                <p class="text-xs text-green-700">• Zaoszczędziłeś {{ cartTotal.toFixed(2) }} zł</p>
                            </div>
                            <div class="flex flex-col items-start gap-2">
                                <h3 class="text-green-900">Gratulacje! Rabat 10% został naliczony</h3>
                                <p class="text-sm text-green-700">Twoje zamówienie kwalifikuje się do zniżki za zakup
                                    wielu kart</p>
                            </div>
                        </div>
                    </div>
                </UCard>
                <UCard v-if="!isAuthenticated || cartItemsCount === 1" class="bg-muted rounded-xl flex flex-col gap-6">
                    <template #header>
                        <div class="flex flex-row items-center gap-2">
                            <Gift class="size-5 text-primary" />
                            <h3>{{ $t('cart.promotions.title') }}</h3>
                        </div>
                    </template>
                    <div class="flex flex-col gap-3 px-6 pb-6">
                        <div v-if="!isAuthenticated" class="flex flex-row gap-3 bg-white rounded-lg p-4">
                            <div class="flex-1">
                                <div class="flex flex-row items-center gap-2">
                                    <UserPlus class="size-4" />
                                    <h3>{{ $t('cart.promotions.accountBonus') }}</h3>
                                </div>
                                <p class="text-sm text-muted-foreground">{{ $t('cart.promotions.accountBonusDesc') }}
                                </p>
                            </div>
                            <div class="flex items-center justify-center">
                                <UButton size="sm" class="rounded-md px-3 py-2 text-sm">{{
                                    $t('cart.promotions.createAccount') }}
                                </UButton>
                            </div>
                        </div>
                        <div v-if="cartItemsCount === 1" class="flex flex-row gap-3 bg-white rounded-lg p-4">
                            <div class="flex-1">
                                <div class="flex flex-row items-center gap-2">
                                    <UserPlus class="size-4" />
                                    <h3>{{ $t('cart.promotions.discountSecond') }}</h3>
                                </div>
                                <p class="text-sm text-muted-foreground">{{ $t('cart.promotions.discountSecondDesc') }}
                                </p>
                            </div>
                            <div class="flex items-center justify-center">
                                <UBadge class="bg-primary text-white font-bold" variant="subtle" size="md">-10%
                                </UBadge>
                            </div>
                        </div>
                    </div>
                </UCard>
            </div>
            <div class="lg:col-span-1">
                <CartSummaryCard @click="goToCheckout" />
            </div>
        </UPageGrid>
    </UContainer>
    <UContainer v-else>
        <div class="flex flex-col items-center justify-center">
            <div class="inline-flex items-center justify-center size-24 rounded-full bg-muted mb-6">
                <ShoppingCart class="size-12 text-muted-foreground" />
            </div>
            <h1 class="text-md mb-4">{{ $t('cart.empty') }}</h1>
            <p class="text-muted-foreground mb-8">{{ $t('cart.emptyDescription') }}</p>
            <div class="flex flex-row gap-4">
                <UButton size="lg" class="" @click="navigateToProductsCollection">
                    {{ $t('cart.buttons.browseShop') }}
                </UButton>
                <UButton size="lg" class="" variant="outline" @click="navigateToConfigurator">{{
                    $t('cart.buttons.useConfigurator') }}
                </UButton>
            </div>
        </div>
    </UContainer>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import { Gift, UserPlus, Plus, CircleCheck, ShoppingCart } from 'lucide-vue-next'
import CartSummaryCard from '@/components/cart/CartSummaryCard.vue'
import CartProductCard from '@/components/cart/CartProductCard.vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const cartStore = useCartStore()

const cartItems = computed(() => cartStore.items)
const cartItemsCount = computed(() => cartStore.cartCount)

const router = useRouter()
const userStore = useUserStore()
const isAuthenticated = computed(() => userStore.isAuthenticated)
const cartTotal = computed(() => cartStore.cartTotal * 0.1)

const goToCheckout = () => {
    if (isAuthenticated.value) {
        router.push('/checkout')
    } else {
        router.push({ path: '/login', query: { redirect: '/checkout' } })
    }
}

const navigateToProductsCollection = () => {
    router.push('/products')
}

const navigateToConfigurator = () => {
    router.push('/configurator')
}
</script>