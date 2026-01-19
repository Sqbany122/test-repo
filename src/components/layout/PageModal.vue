<template>
    <teleport to="body">
        <UModal :open="isOpen" @update:open="(val) => !val && close()" :ui="{
            header: 'border-none p-0 sm:p-0 pt-0 sm:pt-0 min-h-0',
            body: 'p-0 sm:p-0 pt-0 sm:pt-0',
            content: 'p-6 sm:p-6 gap-4 z-[50] overflow-y-auto grid rounded-xl',
            overlay: 'bg-primary/50 z-[50]',
            wrapper: 'z-[50]'
        }" :class="contentClass">
            <template #header>
                <slot name="header" />
            </template>
            <template #body>
                <slot name="body" />
            </template>
        </UModal>
    </teleport>
</template>

<script setup>
const props = defineProps({
    isOpen: {
        type: Boolean,
        default: false
    },
    contentClass: {
        type: String,
        default: ''
    }
})

const emit = defineEmits(['update:isOpen', 'close'])

const close = () => {
    emit('update:isOpen', false)
    emit('close')
}
</script>