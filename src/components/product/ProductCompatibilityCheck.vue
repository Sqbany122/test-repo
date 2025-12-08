<template>
    <UCard class="gap-6">
        <div class="flex flex-col p-6">
            <div class="flex flex-row items-center gap-2 mb-4">
                <Smartphone class="size-5" />
                <h3 class="text-md">{{ $t('product.compatibilityCheck.title') }}</h3>
            </div>

            <div class="flex flex-row gap-2">
                <UInput size="lg" class="w-full rounded-md" :placeholder="$t('product.compatibilityCheck.placeholder')"
                    variant="subtle" v-model="searchQuery">
                    <template #leading>
                        <Search class="size-4 text-muted-foreground" />
                    </template>
                </UInput>
                <UButton size="md" class="px-3 rounded-md" @click="checkCompatibility"
                    :disabled="searchQuery.length === 0">{{
                        $t('product.compatibilityCheck.checkButton') }}</UButton>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { Search, Smartphone } from 'lucide-vue-next'
import { ref } from 'vue'

const searchQuery = ref('')
</script>