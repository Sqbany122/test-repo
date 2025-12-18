<template>
    <UCard class="flex flex-col gap-6 hover:shadow-lg transition-shadow cursor-pointer">
        <div class="flex items-start justify-between gap-4 p-6">
            <div class="flex-1">
                <div class="flex items-center gap-2 mb-2">
                    <UBadge color="neutral" class="text-primary" variant="outline" size="md">
                        {{ props.tutorialArticle.category }}
                    </UBadge>
                    <div class="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock class="size-3" />
                        <span class="text-xs text-muted-foreground">{{ props.tutorialArticle.duration }} min
                            czytania</span>
                    </div>
                </div>
                <h3 class="mb-2 hover:text-primary transition-colors">{{ props.tutorialArticle.title }}</h3>
                <p class="text-sm text-muted-foreground">{{ props.tutorialArticle.description }}</p>
            </div>
            <UButton size="sm" variant="ghost" class="border-none rounded-md" @click="goToTutorialArticle">
                <Download class="size-4" />
            </UButton>
        </div>
    </UCard>
</template>

<script setup>
import { defineProps } from 'vue'
import { Clock, Download } from 'lucide-vue-next'

const props = defineProps({
    tutorialArticle: {
        type: Object,
        required: true
    }
})
</script>