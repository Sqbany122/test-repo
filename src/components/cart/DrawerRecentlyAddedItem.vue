<template>
    <div class="bg-green-50 border border-green-200 rounded-lg p-4">
        <div class="flex gap-4">
            <div
                class="size-20 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg flex items-center justify-center shrink-0">
                <ShoppingCart class="size-8 text-primary/40" />
            </div>
            <div class="flex-1 min-w-0">
                <h4 class="mb-1 truncate text-primary">{{ recentlyAddedItem.name }}</h4>
                <p class="text-sm text-muted-foreground mb-2">{{ recentlyAddedItem.location }}</p>
                <div class="flex items-center gap-2 flex-wrap">
                    <UBadge color="neutral" class="text-primary" variant="outline" size="md">
                        eSIM
                    </UBadge>
                    <span class="text-sm text-primary">•</span>
                    <span class="text-sm text-primary">{{ recentlyAddedItem.dataAmount }}</span>
                    <span class="text-sm text-primary">•</span>
                    <span class="text-sm text-primary">{{ recentlyAddedItem.duration }}</span>
                </div>
                <p class="mt-2">{{ recentlyAddedItem.price }} zł</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { ShoppingCart } from 'lucide-vue-next'

const cartStore = useCartStore()

const recentlyAddedItem = computed(() => cartStore.recentlyAddedItem)
</script>