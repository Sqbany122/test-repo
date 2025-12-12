<template>
    <UCard class="p-6">
        <div class="flex items-start gap-3 mb-3">
            <div class="relative flex shrink-0 overflow-hidden rounded-full size-10">
                <span data-slot="avatar-fallback"
                    class="flex size-full items-center justify-center rounded-full bg-primary/10 text-primary">{{
                        review.author.name.charAt(0) }}</span>
            </div>
            <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-1">
                    <p class="truncate">{{ review.author.name }}</p>
                    <UBadge color="neutral" class="text-primary" variant="outline" size="md">
                        <CircleCheckBig class="size-3" />
                    </UBadge>
                </div>
                <div class="flex items-center gap-1">
                    <Star v-for="i in review.rating" :key="i" class="size-4 fill-yellow-400 text-yellow-400" />
                </div>
            </div>
        </div>
        <div class="flex flex-col gap-2 mb-3">
            <p class="text-md">{{ review.title }}</p>
            <p class="text-sm text-muted-foreground">{{ review.description }}</p>
        </div>
        <div class="flex flex-row justify-between">
            <p class="text-xs text-muted-foreground">{{ productName }}</p>
            <p class="text-xs text-muted-foreground">{{ review.createdAt }}</p>
        </div>
    </UCard>
</template>

<script setup>
import { Star, CircleCheckBig } from 'lucide-vue-next'

const props = defineProps({
    review: {
        type: Object,
        required: true
    },
    productName: {
        type: String,
        required: true
    }
})
</script>