<template>
    <div class="border border-[#F9F5F0] rounded-[12px] p-[10px_12px_10px_12px] bg-[#F8F3ED] gap-[4px] flex flex-col">
        <div class="flex flex-row items-center gap-2">
            <component :is="icon" class="size-4 text-primary" />
            <h3 class="font-onest text-[14px] font-semibold leading-[150%] text-[#1F2937]">{{ title }}</h3>
        </div>
        <div class="pl-6 text-sm">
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
