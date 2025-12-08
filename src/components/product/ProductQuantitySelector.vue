<template>
    <div class="flex flex-col gap-2">
        <h3>{{ $t('product.quantity') }}</h3>
        <div class="flex flex-row items-center justify-between">
            <div class="flex flex-row items-center gap-3">
                <UButton size="xs" variant="outline" class="p-3" @click="decrementQuantity">
                    <Minus class="size-3" />
                </UButton>
                <span class="w-12 text-center">{{ props.quantity }}</span>
                <UButton size="xs" variant="outline" class="p-3" @click="incrementQuantity">
                    <Plus class="size-3" />
                </UButton>
            </div>
            <span class="text-2xl">{{ props.price * props.quantity }} zł</span>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { Plus, Minus } from 'lucide-vue-next'

const props = defineProps({
    price: {
        type: Number,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    }
})

const emit = defineEmits(['update:quantity'])

const decrementQuantity = () => {
    if (props.quantity > 1) {
        emit('update:quantity', props.quantity - 1)
    }
}

const incrementQuantity = () => {
    emit('update:quantity', props.quantity + 1)
}
</script>