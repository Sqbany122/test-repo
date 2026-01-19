<template>
    <div class="flex flex-col gap-2">
        <div class="relative h-[48px] rounded-xl border transition-colors duration-200 bg-white" :class="[
            isFocused ? 'border-[#1C337F]' : 'border-[#A4ADCB]'
        ]">
            <UInput v-bind="$attrs" :model-value="modelValue" v-maska="maska"
                @update:model-value="$emit('update:modelValue', $event)" class="w-full" :ui="{
                    root: 'border-none focus:ring-0 shadow-none',
                    base: '!bg-transparent !border-none !ring-0 !shadow-none block w-full pt-5 pb-2 px-5 text-[16px] font-normal text-[#1F2937] placeholder:text-transparent',
                    padding: { sm: 'p-0', md: 'p-0', lg: 'p-0', xl: 'p-0' }
                }" variant="none" @focus="onFocus" @blur="onBlur" />
            <label
                class="absolute left-5 transition-all duration-200 pointer-events-none text-gray-500 truncate max-w-[calc(100%-2rem)]"
                :class="[
                    (isFocused || hasValue)
                        ? 'top-1 text-xs text-gray-500'
                        : 'top-3 text-base'
                ]">
                {{ label }}
            </label>
        </div>
        <div class="ml-5">
            <slot name="helperText"></slot>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { vMaska } from 'maska/vue'

const props = defineProps({
    modelValue: {
        type: [String, Number],
        default: ''
    },
    label: {
        type: String,
        default: ''
    },
    maska: {
        type: String,
        default: ''
    }
})

const emit = defineEmits(['update:modelValue'])

const isFocused = ref(false)

const hasValue = computed(() => {
    return props.modelValue !== null && props.modelValue !== undefined && props.modelValue !== ''
})

const onFocus = () => {
    isFocused.value = true
}

const onBlur = () => {
    isFocused.value = false
}
</script>
