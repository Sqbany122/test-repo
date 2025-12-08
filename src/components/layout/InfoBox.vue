<template>
    <div class="border rounded-md p-4 gap-4">
        <div class="flex flex-row items-center gap-2">
            <component :is="icon" class="size-4 text-black" />
            <h3 class="text-sm">{{ title }}</h3>
        </div>
        <div class="pl-6 pt-4 text-sm text-muted-foreground">
            <slot name="description" />
        </div>
    </div>
</template>

<script setup>
import { defineProps } from 'vue'
import { Info } from 'lucide-vue-next'

const props = defineProps({
    icon: {
        type: Object,
        required: false,
        default: Info
    },
    title: {
        type: String,
        required: false,
        default: ''
    },
})
</script>