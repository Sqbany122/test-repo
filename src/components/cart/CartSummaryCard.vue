<template>
    <UCard class="flex flex-col gap-6 sticky top-24">
        <template #header>
            <h3>{{ $t('cart.summary.title') }}</h3>
        </template>
        <div class="px-6 pb-6">
            <div class="space-y-3">
                <div class="flex items-center justify-between">
                    <span class="text-muted-foreground">
                        {{ $t('cart.summary.subtotal') }}
                    </span>
                    <span>{{ cartTotal.toFixed(2) }} zł</span>
                </div>
                <div v-if="cartItemsCount > 1" class="flex items-center justify-between">
                    <span class="text-green-600">
                        {{ $t('cart.summary.moreCardsDiscount') }}
                    </span>
                    <span class="text-green-600">-{{ moreCardsDiscount.toFixed(2) }} zł</span>
                </div>
                <div v-if="promoCode" class="flex items-center justify-between">
                    <span class="text-green-600">
                        {{ $t('cart.summary.discount', { code: promoCode }) }}
                    </span>
                    <span class="text-green-600">-123 zł</span>
                </div>
                <div v-if="cartAdditionalItemsTotal > 0" class="flex items-center justify-between">
                    <span class="text-muted-foreground">
                        {{ $t('cart.summary.addOns') }}
                    </span>
                    <span>{{ cartAdditionalItemsTotal }} zł</span>
                </div>
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <Truck class="size-4 text-muted-foreground" />
                        <span class="text-muted-foreground">{{ $t('cart.summary.shipping') }}</span>
                    </div>
                    <span>{{ cartShippingCost }} zł</span>
                </div>
                <div class="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                    {{ $t('cart.summary.freeShippingInfo', { price: cartSubTotal.toFixed(2) }) }}
                </div>
                <USeparator />
                <div class="flex items-center justify-between">
                    <span class="font-medium">{{ $t('cart.summary.total') }}</span>
                    <span class="text-2xl">{{ cartFinalTotal.toFixed(2) }} zł</span>
                </div>
                <div v-if="!promoCode" class="flex items-end gap-2">
                    <UFormField :label="$t('cart.summary.discountCode')" class="w-full">
                        <UInput size="lg" class="w-full" placeholder="Wpisz kod" v-model="inputPromoCode" />
                    </UFormField>
                    <UButton size="md" class="px-3 rounded-md" :disabled="!inputPromoCode" @click="applyDiscountCode">
                        <Tag class="size-4" />
                    </UButton>
                </div>
                <div v-else class="flex items-end gap-2">
                    <UFormField :label="$t('cart.summary.discountCode')" class="w-full" disabled>
                        <UInput size="lg" class="w-full" v-model="promoCode" disabled />
                    </UFormField>
                    <UButton size="md" class="px-3 rounded-md" variant="outline" @click="removePromoCode">
                        <span>Usuń</span>
                    </UButton>
                </div>
                <UButton class="w-full" @click="props.onClick">
                    {{ $t('cart.summary.placeOrder') }}
                </UButton>
                <UButton class="w-full" variant="outline" @click="navigateToProductsCollection">
                    {{ $t('cart.summary.continueShopping') }}
                </UButton>
                <div class="pt-4 space-y-2 text-sm text-muted-foreground">
                    <div class="flex items-center gap-2">
                        <div class="size-2 rounded-full bg-green-600"></div>{{ $t('cart.benefits.support') }}
                    </div>
                    <div class="flex items-center gap-2">
                        <div class="size-2 rounded-full bg-green-600"></div>{{ $t('cart.benefits.guarantee') }}
                    </div>
                    <div class="flex items-center gap-2">
                        <div class="size-2 rounded-full bg-green-600"></div>{{ $t('cart.benefits.fullRefund') }}
                    </div>
                </div>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Truck, Tag } from 'lucide-vue-next'
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'

const router = useRouter()

const navigateToProductsCollection = () => {
    router.push('/products')
}

const cartStore = useCartStore()

const cartTotal = computed(() => cartStore.cartTotal)
const cartFinalTotal = computed(() => cartStore.cartFinalTotal)
const cartShippingCost = computed(() => cartStore.cartShippingCost)
const cartSubTotal = computed(() => cartTotal.value + cartShippingCost.value)
const cartAdditionalItemsTotal = computed(() => cartStore.cartAdditionalItemsTotal)
const cartItemsCount = computed(() => cartStore.cartCount)
const moreCardsDiscount = computed(() => cartItemsCount.value >= 2 ? cartTotal.value * 0.1 : 0)
const promoCode = computed(() => cartStore.getPromoCode)

const props = defineProps({
    onClick: {
        type: Function,
        required: true
    }
})

const inputPromoCode = ref('')

const applyDiscountCode = () => {
    cartStore.setPromoCode(inputPromoCode.value)
}

const removePromoCode = () => {
    cartStore.removePromoCode()
    inputPromoCode.value = ''
}

</script>