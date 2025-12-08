<template>
    <div class="flex flex-col">
        <div class="flex flex-col gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all" :class="[
            modelValue === value ? 'border-primary bg-primary/5' : 'border-transparent hover:border-primary/50 bg-white border-2 !border-gray-100'
        ]" @click="select">
            <div class="flex items-center gap-3">
                <!-- Radio Circle -->
                <div class="relative flex items-center justify-center size-5 rounded-full border transition-colors shrink-0"
                    :class="[
                        modelValue === value ? 'border-primary bg-primary' : 'border-muted-foreground'
                    ]">
                    <div v-if="modelValue === value" class="size-2 rounded-full bg-background" />
                </div>

                <!-- Content -->
                <div class="flex flex-row justify-between w-full">
                    <div class="flex flex-row items-center gap-2">
                        <!-- Icon handling -->
                        <UIcon v-if="icon" :name="icon" class="size-5" />

                        <div class="flex flex-col">
                            <span class="text-sm font-medium">{{ label }}</span>
                            <span v-if="description" class="text-sm text-muted-foreground">{{ description }}</span>
                        </div>
                    </div>
                    <div class="flex flex-col items-end gap-1">
                        <span v-if="price" class="text-md font-medium">{{ price }}</span>
                        <div v-if="deliveryTime" class="flex flex-row items-center gap-1">
                            <Clock class="size-3 text-muted-foreground" />
                            <span class="text-xs text-muted-foreground">{{ deliveryTime }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- Slot for additional content -->
        <div v-if="$slots.default" class="pl-8">
            <slot />
        </div>
    </div>
</template>

<script setup>
import { Clock } from 'lucide-vue-next'

const props = defineProps({
    modelValue: {
        type: [String, Number, Object],
        default: undefined
    },
    value: {
        type: [String, Number, Object],
        required: true
    },
    label: {
        type: String,
        default: ''
    },
    description: {
        type: String,
        default: ''
    },
    price: {
        type: String,
        default: ''
    },
    icon: {
        type: [String, Object],
        default: null
    },
    deliveryTime: {
        type: String,
        default: ''
    }
})

const emit = defineEmits(['update:modelValue'])

const select = () => {
    emit('update:modelValue', props.value)
}
</script>
