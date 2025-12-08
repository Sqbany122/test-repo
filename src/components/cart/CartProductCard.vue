<template>
    <UCard class="p-6">
        <div class="flex flex-row gap-4 mb-4">
            <div class="size-20 rounded-lg bg-muted flex items-center justify-center shrink-0">
                123123
            </div>
            <div class="flex flex-col w-full">
                <div class="flex flex-row justify-between w-full">
                    <div>
                        <h3 class="text-md mb-1">{{ product.name }}</h3>
                        <p class="text-sm text-muted-foreground mb-2">{{ product.location }} • {{ product.duration }}
                        </p>
                    </div>
                    <div>
                        <UBadge color="neutral" class="text-primary" variant="outline" size="md">
                            {{ product.type }}
                        </UBadge>
                    </div>
                </div>
                <div class="flex flex-col gap-2">
                    <UBadge v-if="product.sameCardForDifferentDevice" color="neutral" class="w-fit text-primary"
                        variant="outline" size="md">
                        <Smartphone class="size-3" />
                        {{ product.sameCardForDifferentDevice }}
                    </UBadge>
                    <div class="flex flex-wrap gap-2 mb-3">
                        <UBadge v-for="tag in product.tags" :key="tag" color="neutral" class="text-primary"
                            variant="outline" size="md">
                            {{ tag }}
                        </UBadge>
                    </div>
                </div>
                <div class="flex flex-row justify-between w-full">
                    <p class="text-xl">{{ product.price }} zł</p>
                    <UButton size="sm" color="outline" class="border-none text-red-500 hover:text-red-500"
                        @click="removeItem(product.cartItemId)">
                        <Trash2 class="size-4" />
                    </UButton>
                </div>
            </div>
        </div>
        <USeparator class="my-4" />
        <div class="flex flex-col w-full">
            <div class="flex flex-row items-center gap-2 mb-2">
                <Gift class="size-4" />
                <h3>{{ $t('cart.productCard.productAdditionalItems') }}</h3>
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
                <CartProductAdditionalItem :cartItemId="product.cartItemId" />
            </div>
        </div>
        <USeparator class="my-4" />
        <div class="w-full border border-dashed !border-black/50 rounded-xl bg-primary/5 p-3 flex flex-row gap-3">
            <div class="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <UserPlus class="size-6 text-primary/40" />
            </div>
            <div class="flex-1 flex-col">
                <h3 class="mb-1">{{ $t('cart.productCard.addSameCardTitle') }}</h3>
                <p class="text-sm text-muted-foreground">{{ $t('cart.productCard.addSameCardDescription', {
                    product:
                        product.name
                }) }}</p>
            </div>
            <UButton size="sm" class="rounded-md px-3 py-2 bg-card text-primary font-bold" @click="openModal">
                {{ $t('cart.productCard.addSameCardButton') }}
            </UButton>
        </div>
    </UCard>
    <AddSameCardModal :isOpen="isOpen" :product="product" @update:isOpen="isOpen = $event" @close="close" />
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import { Trash2, Gift, UserPlus, Smartphone } from 'lucide-vue-next'

defineProps({
    product: {
        type: Object,
        required: true
    }
})

const removeItem = (cartItemId) => {
    useCartStore().removeItem(cartItemId)
}

// MODAL
const isOpen = ref(false)

const close = () => {
    isOpen.value = false
}

const openModal = () => {
    isOpen.value = true
}
</script>