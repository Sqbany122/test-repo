<template>
    <div class="bg-muted/50 rounded-16 p-4">
        <div class="flex flex-col w-full">
            <div class="flex flex-row items-center justify-between gap-2 w-full">
                <h2 class="tex-[18px] font-bold">{{ title }}</h2>
                <UButton variant="ghost" color="primary" size="sm" class="px-2" @click="handleEdit">
                    <Pencil class="size-4" />
                </UButton>
            </div>
            <div class="flex flex-col gap-2">
                <slot name="content" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { Pencil } from 'lucide-vue-next'

const props = defineProps({
    title: {
        type: String,
        required: true
    },
    id: {
        type: [String, Number],
        required: true
    }
})

const emit = defineEmits(['edit'])

const handleEdit = () => {
    emit('edit', props.id)
}
</script>