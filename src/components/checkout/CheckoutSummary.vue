<template>
    <UCard class="rounded-xl bg-card flex flex-col gap-6 sticky top-24">
        <template #header>
            <h3 class="text-base font-semibold">{{ $t('checkout.summary.title') }}</h3>
        </template>

        <div class="space-y-4 px-6 pb-6">
            <!-- Products List -->
            <div class="space-y-2 max-h-96 overflow-y-auto">
                <div v-for="item in cartItems" :key="item.cartItemId" class="border rounded-lg overflow-hidden">
                    <div class="flex gap-3 p-3">
                        <!-- Product Icon -->
                        <div class="size-12 rounded bg-muted flex items-center justify-center shrink-0">
                            <UIcon :name="item.icon" class="size-6 text-muted-foreground" />
                        </div>

                        <!-- Product Info -->
                        <div class="flex-1 min-w-0">
                            <p class="text-sm font-medium truncate">{{ item.name }}</p>
                            <p class="text-xs text-muted-foreground">{{ item.location }} • {{ item.duration }}</p>
                            <div class="flex items-center gap-2 mt-1">
                                <UBadge size="md" variant="subtle">{{ item.type }}</UBadge>
                            </div>
                            <p v-if="getSelectedAdditionalItems(item).length > 0" class="text-xs text-primary mt-1">{{
                                $t('checkout.summary.numberOfAddOns', {
                                    count:
                                        getSelectedAdditionalItems(item).length
                                }) }}</p>
                        </div>

                        <!-- Price -->
                        <div class="flex flex-col items-end justify-between shrink-0">
                            <p class="text-sm font-semibold">{{ item.price }} zł</p>
                            <div v-if="getSelectedAdditionalItems(item).length > 0"
                                class="size-6 rounded-full bg-muted flex items-center justify-center cursor-pointer"
                                @click="showAdditionalItems(item.cartItemId)">
                                <Minus v-if="expandedItems.has(item.cartItemId)" class="size-3 text-muted-foreground" />
                                <Plus v-else class="size-3 text-muted-foreground" />
                            </div>
                        </div>
                    </div>
                    <div v-if="expandedItems.has(item.cartItemId) && getSelectedAdditionalItems(item).length > 0"
                        class="border-t bg-accent/30 p-3 space-y-2 bg-muted/50">
                        <p class="text-xs font-medium text-muted-foreground mb-2">{{
                            $t('checkout.summary.selectedAddOns') }}
                        </p>
                        <div v-for="additionalItem in getSelectedAdditionalItems(item)" :key="additionalItem.id"
                            class="flex items-center justify-between text-sm">
                            <div class="flex items-center gap-2">
                                <CircleCheck class="size-3 text-primary" />
                                <span>{{ additionalItem.name }}</span>
                            </div>
                            <span class="font-medium">+{{ additionalItem.price }} zł</span>
                        </div>
                    </div>
                </div>
            </div>

            <USeparator />

            <!-- Summary Details -->
            <div class="space-y-2">
                <div class="flex items-center justify-between text-sm">
                    <span class="text-muted-foreground">{{ $t('checkout.summary.products') }}</span>
                    <span class="font-medium">{{ productsTotal.toFixed(2) }} zł</span>
                </div>

                <div class="flex items-center justify-between text-sm">
                    <span class="text-muted-foreground">{{ $t('checkout.summary.addOns') }}</span>
                    <span class="font-medium">{{ cartAdditionalItemsTotal.toFixed(2) }} zł</span>
                </div>

                <div class="flex items-center justify-between text-sm">
                    <div class="flex items-center gap-2">
                        <UIcon name="i-lucide-truck" class="size-4 text-muted-foreground" />
                        <span class="text-muted-foreground">{{ $t('checkout.summary.shipping') }}</span>
                    </div>
                    <span v-if="deliveryMethod.price === 0" class="text-green-600 font-medium">Gratis</span>
                    <span v-else class="font-medium">{{ deliveryMethod.price.toFixed(2) }} zł</span>
                </div>
            </div>

            <USeparator />

            <!-- Total -->
            <div class="flex items-center justify-between">
                <span>{{ $t('checkout.summary.total') }}</span>
                <span class="text-2xl">{{ totalPrice.toFixed(2) }} zł</span>
            </div>

            <div v-if="paymentMethod && everyStepCompleted" class="flex flex-col gap-4 border-t pt-4">
                <UCheckbox class="font-bold" required :label="$t('checkout.summary.acceptTerms')"
                    v-model="acceptTerms" />
                <UCheckbox :label="$t('checkout.summary.acceptPromotions')" v-model="acceptPromotions" />
                <UButton class="w-full" @click="placeOrder">
                    <span class="text-sm font-semibold">{{ $t('checkout.summary.placeOrder') }}</span>
                </UButton>
            </div>

            <!-- Trust Badges -->
            <div class="pt-4 space-y-3 text-sm text-muted-foreground border-t">
                <div class="flex items-center gap-2">
                    <UIcon name="i-lucide-shield-check" class="size-4 text-green-600" />
                    <span>{{ $t('checkout.summary.securePayment') }}</span>
                </div>
                <div class="flex items-center gap-2">
                    <UIcon name="i-lucide-circle-check" class="size-4 text-green-600" />
                    <span>{{ $t('checkout.summary.moneyBackGuarantee') }}</span>
                </div>
                <div class="flex items-center gap-2">
                    <UIcon name="i-lucide-clock" class="size-4 text-green-600" />
                    <span>{{ $t('checkout.summary.support') }}</span>
                </div>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import { Plus, CircleCheck, Minus } from 'lucide-vue-next'
import { useCheckoutStore } from '@/stores/checkout'
import { storeToRefs } from 'pinia'
import { useAppToast } from '@/composables/useAppToast'
import { useRouter } from 'vue-router'

const router = useRouter()
const checkoutStore = useCheckoutStore()
const { data } = storeToRefs(checkoutStore)
const paymentMethod = computed(() => data.value.paymentMethod)
const { showInfoToast } = useAppToast()

const cartStore = useCartStore()
const cartItems = computed(() => cartStore.items)
const expandedItems = ref(new Set())
const everyStepCompleted = computed(() => checkoutStore.everyStepCompleted)
const deliveryMethod = computed(() => data.value.deliveryMethod)
const acceptTerms = ref(false)
const acceptPromotions = ref(false)

// Computed properties for totals
const productsTotal = computed(() => cartStore.cartTotal)
const cartAdditionalItemsTotal = computed(() => cartStore.cartAdditionalItemsTotal)
const totalPrice = computed(() => cartStore.cartFinalTotal)

function getSelectedAdditionalItems(item) {
    return (item.selectedAdditionalItems || []).map(selectedId => {
        return (item.availableAdditionalItems || []).find(opt => opt.id === selectedId)
    }).filter(Boolean)
}

function showAdditionalItems(cartItemId) {
    if (expandedItems.value.has(cartItemId)) {
        expandedItems.value.delete(cartItemId)
    } else {
        expandedItems.value.add(cartItemId)
    }
}

const placeOrder = () => {
    if (!acceptTerms.value) {
        showInfoToast(
            'Zaakceptuj regulamin',
            'Musisz zaakceptować regulamin i politykę prywatności'
        )
        return
    }

    router.push('/payment')
}
</script>
