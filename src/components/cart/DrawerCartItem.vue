<template>
    <div v-for="item in groupedCartItems" :key="item.id"
        class="flex gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
        <div
            class="size-16 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg flex items-center justify-center shrink-0">
            <ShoppingCart class="size-6 text-primary/40" />
        </div>
        <div class="flex-1 min-w-0">
            <p class="truncate mb-1 text-primary">{{ item.name }}</p>
            <p class="text-sm text-muted-foreground mb-1">{{ item.location }}</p>
            <div class="flex items-center gap-2">
                <UBadge color="neutral" class="text-primary" variant="outline" size="md">
                    {{ item.quantity }}x
                </UBadge>
                <span class="text-sm text-primary">
                    {{ item.totalPrice }} zł
                </span>
            </div>
        </div>
        <UButton size="sm" variant="none" class="border-none" @click="removeOneInstance(item.cartItemIds)">
            <X class="size-4 text-primary" />
        </UButton>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { ShoppingCart, X } from 'lucide-vue-next'

const cartStore = useCartStore()

const groupedCartItems = computed(() => {
    const grouped = {}
    cartStore.items.forEach(item => {
        if (grouped[item.id]) {
            grouped[item.id].quantity++
            grouped[item.id].totalPrice += item.price
            grouped[item.id].cartItemIds.push(item.cartItemId)
        } else {
            grouped[item.id] = {
                ...item,
                quantity: 1,
                totalPrice: item.price,
                cartItemIds: [item.cartItemId]
            }
        }
    })
    return Object.values(grouped)
})

function removeOneInstance(cartItemIds) {
    if (cartItemIds.length > 0) {
        const cartItemIdToRemove = cartItemIds[cartItemIds.length - 1]
        cartStore.removeItem(cartItemIdToRemove)
    }
}
</script>