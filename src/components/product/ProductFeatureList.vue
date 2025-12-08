<template>
    <div class="flex items-center gap-3">
        <div class="size-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Check class="size-3 text-primary" />
        </div><span class="text-black">{{ feature }}</span>
    </div>
</template>

<script setup>
import { defineProps } from 'vue'
import { Check } from 'lucide-vue-next'

const props = defineProps({
    feature: {
        type: String,
        required: false,
        default: ''
    }
})
</script>