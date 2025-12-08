<template>
    <div v-for="item in availableAdditionalItems" :key="item.id" :class="[
        'flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all border-border hover:border-primary/50',
        isItemSelected(item.id) ? 'bg-muted/50 ring ring-black' : 'bg-card'
    ]" @click="toggleItem(item)">
        <UCheckbox :model-value="isItemSelected(item.id)" class="mt-0.5" />
        <div class="flex-1 min-w-0">
            <div class="flex items-start gap-2 mb-1">
                <Shield class="size-4 text-primary shrink-0 mt-0.5" />
                <div class="flex-1 min-w-0">
                    <p class="text-sm truncate">{{ item.name || item.title }}</p>
                    <p v-if="item.description" class="text-xs text-muted-foreground">{{ item.description }}</p>
                </div>
            </div>
            <p class="text-sm mt-1">+{{ item.price }} zł</p>
        </div>
    </div>
</template>

<script setup>
import { Shield } from 'lucide-vue-next';
import { computed } from 'vue';
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()

const props = defineProps({
    cartItemId: {
        type: [String, Number],
        required: true
    }
})

const availableAdditionalItems = computed(() => {
    return cartStore.getItemAvailableAdditionalItems(props.cartItemId)
})

const selectedItems = computed(() => {
    return cartStore.getItemSelectedAdditionalItems(props.cartItemId)
})

function isItemSelected(itemId) {
    return selectedItems.value.includes(itemId)
}

function toggleItem(item) {
    if (isItemSelected(item.id)) {
        // Remove item
        const updated = selectedItems.value.filter(selectedId => selectedId !== item.id)
        cartStore.addAdditionalItems(props.cartItemId, updated)
    } else {
        // Add item
        const updated = [...selectedItems.value, item.id]
        cartStore.addAdditionalItems(props.cartItemId, updated)
    }
}
</script>