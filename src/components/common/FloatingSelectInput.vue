<template>
    <div ref="containerRef"
        class="relative h-[48px] rounded-xl border transition-colors duration-200 bg-white cursor-text" :class="[
            isFocused ? 'border-[#1C337F]' : 'border-[#A4ADCB]'
        ]" @click="focusInput">
        <UInputMenu ref="inputMenuRef" v-bind="$attrs" :model-value="modelValue" :items="items"
            :option-attribute="optionAttribute" :value-attribute="valueAttribute"
            @update:model-value="$emit('update:modelValue', $event)" class="w-full h-full" variant="none" :ui="{
                base: '!bg-transparent !border-none !ring-0 !shadow-none block w-full h-full pt-5 pb-2 px-5 text-[16px] font-normal text-[#1F2937] placeholder:text-transparent',
                padding: { sm: 'p-0', md: 'p-0', lg: 'p-0', xl: 'p-0' },
                trailing: { padding: { sm: 'pr-5', md: 'pr-5', lg: 'pr-5', xl: 'pr-5' } }
            }" @focus="onFocus" @blur="onBlur">
            <template #trailing>
                <button type="button" tabindex="-1"
                    class="flex items-center justify-center cursor-pointer pointer-events-auto"
                    @click.stop="focusInput">
                    <UIcon name="i-heroicons-chevron-down-20-solid" class="w-5 h-5 text-gray-400" />
                </button>
            </template>
        </UInputMenu>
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
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
    modelValue: {
        type: [String, Number, Object, Array],
        default: ''
    },
    label: {
        type: String,
        default: ''
    },
    items: {
        type: Array,
        default: () => []
    },
    optionAttribute: {
        type: String,
        default: 'label'
    },
    valueAttribute: {
        type: String,
        default: undefined
    }
})

const emit = defineEmits(['update:modelValue'])

const inputMenuRef = ref(null)
const containerRef = ref(null)
const isFocused = ref(false)

const hasValue = computed(() => {
    if (Array.isArray(props.modelValue)) {
        return props.modelValue.length > 0
    }
    return props.modelValue !== null && props.modelValue !== undefined && props.modelValue !== ''
})

const onFocus = () => {
    isFocused.value = true
}

const onBlur = () => {
    isFocused.value = false
}

const focusInput = () => {
    if (containerRef.value) {
        const input = containerRef.value.querySelector('input')
        if (input) {
            input.focus()
        }
    }
}
</script>

<style scoped>
/* Ensure deep styling overrides if props don't propagate perfectly */
:deep(input) {
    background-color: transparent !important;
    border: none !important;
    box-shadow: none !important;
    padding-top: 1.25rem !important;
    /* pt-5 */
    padding-bottom: 0.5rem !important;
    /* pb-2 */
    padding-left: 1.25rem !important;
    /* px-5 */
    padding-right: 1.25rem !important;
    height: 100% !important;
}

:deep(.relative) {
    height: 100%;
}
</style>
