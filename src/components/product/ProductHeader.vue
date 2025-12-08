<template>
    <h1 class="mb-2 text-2xl font-medium text-black">{{ name }}</h1>
    <p class="text-muted-foreground">{{ location }}</p>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
    name: {
        type: String,
        required: false,
        default: ''
    },
    location: {
        type: String,
        required: false,
        default: ''
    }
})
</script>