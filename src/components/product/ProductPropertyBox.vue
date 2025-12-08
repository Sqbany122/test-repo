<template>
    <div class="border rounded-lg p-4">
        <component :is="icon" class="size-5 mb-2 text-black" />
        <p class="text-sm text-muted-foreground mb-1">{{ title }}</p>
        <p>{{ value }}</p>
    </div>
</template>

<script setup>
import { defineProps } from 'vue'
import { Signal, Calendar, MapPin, Globe } from 'lucide-vue-next'
import { computed } from 'vue'

const props = defineProps({
    icon: {
        type: String,
        required: false,
        default: ''
    },
    title: {
        type: String,
        required: false,
        default: ''
    },
    value: {
        type: String,
        required: false,
        default: ''
    }
})

const icon = computed(() => {
    switch (props.icon) {
        case 'signal':
            return Signal
        case 'calendar':
            return Calendar
        case 'map-pin':
            return MapPin
        case 'globe':
            return Globe
    }
})
</script>