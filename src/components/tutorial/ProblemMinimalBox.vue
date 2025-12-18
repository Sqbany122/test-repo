<template>
    <UCard class="flex flex-col gap-6 hover:shadow-lg transition-shadow cursor-pointer">
        <div class="flex items-start gap-3 p-6">
            <div class="size-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <TriangleAlert class="size-5 text-red-500" />
            </div>
            <div class="flex-1">
                <h4 class="mb-2">{{ props.tutorialProblem.title }}</h4>
                <p class="text-sm text-muted-foreground mb-3">{{ props.tutorialProblem.description }}</p>
                <UButton size="sm" variant="ghost" class="border-none rounded-md gap-2 px-0">
                    <span class="text-sm font-semibold">Zobacz szczegóły</span>
                    <ArrowRight class="size-4" />
                </UButton>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { defineProps } from 'vue'
import { ArrowRight, TriangleAlert } from 'lucide-vue-next'

const props = defineProps({
    tutorialProblem: {
        type: Object,
        required: true
    }
})
</script>