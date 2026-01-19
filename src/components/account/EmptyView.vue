<template>
    <div class="w-full flex flex-col items-center justify-center gap-4 py-5">
        <Meh class="size-14" />
        <span class="text-[20px]">{{ description }}</span>
    </div>
</template>

<script setup>
import { Meh } from 'lucide-vue-next'

const props = defineProps({
    description: {
        type: String,
        required: true
    }
})
</script>