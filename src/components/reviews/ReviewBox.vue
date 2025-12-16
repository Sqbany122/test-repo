<template>
    <UCard class="p-6">
        <div class="flex items-start justify-between mb-4">
            <div class="flex items-start gap-3"><span data-slot="avatar"
                    class="relative flex size-10 shrink-0 overflow-hidden rounded-full"><span
                        data-slot="avatar-fallback"
                        class="bg-muted flex size-full items-center justify-center rounded-full">{{
                            review.author.name.charAt(0) }}</span></span>
                <div>
                    <div class="flex items-center gap-2 mb-1">
                        <p>{{ review.author.name }}</p>
                        <UBadge color="neutral" class="text-primary bg-muted/50" variant="outline" size="md">
                            <CircleCheckBig class="size-3" />
                            Zweryfikowany zakup
                        </UBadge>
                    </div>
                    <p class="text-sm text-muted-foreground">{{ review.createdAt }}</p>
                </div>
            </div>

            <div class="flex items-center gap-1">
                <Star v-for="i in review.rating" :key="i" class="size-4 fill-black" />
            </div>
        </div>
        <UBadge color="neutral" class="text-primary mb-3" variant="outline" size="md">
            {{ review.product.name }}
        </UBadge>
        <h4 class="mb-2">{{ review.title }}</h4>
        <p class="text-muted-foreground mb-4">{{ review.description }}</p>
        <div class="flex items-center justify-between pt-4 border-t">
            <UButton size="md" variant="ghost" class="border-none text-muted-foreground items-center gap-2 px-0"
                @click="markAsHelpful(review.id)">
                <ThumbsUp class="size-4" />
                Pomocne ({{ review.helpfulCount }})
            </UButton>
        </div>
    </UCard>
</template>

<script setup>
import { Star, CircleCheckBig, ThumbsUp } from 'lucide-vue-next'

const props = defineProps({
    review: {
        type: Object,
        required: true
    }
})
</script>