<template>
    <UCard class="flex flex-col gap-6 hover:shadow-lg transition-shadow cursor-pointer group"
        :ui="{ header: 'px-0 pt-0 sm:px-0' }" @click="goToTutorialVideo">
        <template #header>
            <div class="relative aspect-video bg-muted overflow-hidden">
                <img :src="props.tutorialVideo.thumbnail" alt="Tutorial Video Thumbnail"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <div
                    class="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <div class="size-14 rounded-full bg-white/90 flex items-center justify-center">
                        <Play class="size-6 text-primary ml-1" />
                    </div>
                </div>
                <UBadge color="neutral"
                    class="inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs absolute top-2 right-2 bg-card text-primary"
                    size="md">
                    {{ props.tutorialVideo.duration }}
                </UBadge>
            </div>
        </template>
        <div class="px-6 pb-6 pt-4">
            <div class="flex items-center gap-2 mb-2">
                <UBadge variant="outline" color="neutral" class="text-primary" size="md">
                    {{ props.tutorialVideo.category }}
                </UBadge>
                <UBadge color="neutral" class="text-primary bg-muted/50" size="md">
                    {{ props.tutorialVideo.difficulty }}
                </UBadge>
            </div>
            <h3 class="mb-2 transition-colors">{{ props.tutorialVideo.title }}</h3>
            <p class="text-sm text-muted-foreground mb-3">{{ props.tutorialVideo.description }}</p>
            <div class="flex items-center gap-4 text-xs text-muted-foreground">
                <div class="flex items-center gap-1">
                    <Eye class="size-3" />
                    {{ props.tutorialVideo.views }} wyświetleń
                </div>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { defineProps } from 'vue'
import { Eye, Play } from 'lucide-vue-next'

const props = defineProps({
    tutorialVideo: {
        type: Object,
        required: true
    }
})
</script>