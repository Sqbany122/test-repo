<template>
    <PageModal :isOpen="isOpen" @close="close">
        <template #header>
            <div class="flex flex-row items-start justify-between w-full">
                <div class="flex flex-col gap-1">
                    <h3 class="text-lg font-semibold">{{ title }}</h3>
                    <p class="text-sm text-muted-foreground">
                        {{ description }}
                    </p>
                </div>
                <button type="button" @click="close">
                    <X class="size-4" />
                </button>
            </div>
        </template>
        <template #body>
            <div class="space-y-6">
                <div class="flex flex-col gap-3">
                    <div class="flex flex-row gap-2">
                        <UInput size="lg" class="w-full rounded-md" :placeholder="placeholder" variant="subtle"
                            v-model="searchQuery">
                            <template #leading>
                                <Search class="size-4 text-muted-foreground" />
                            </template>
                        </UInput>
                        <UButton size="md" class="px-3 rounded-md" @click="handleCheck">Sprawdź</UButton>
                    </div>
                </div>
                <div class="border-t pt-6 mt-2">
                    <div class="flex flex-col md:flex-row items-center gap-6">
                        <div class="flex flex-col gap-2">
                            <div class="flex flex-row gap-2 items-center">
                                <Search class="size-5" />
                                <h3 class="text-md">Skanuj telefonem</h3>
                            </div>
                            <p class="text-sm text-muted-foreground">
                                Zeskanuj kod QR swoim telefonem, odczytaj model urządzenia i wpisz go tutaj
                            </p>
                            <p class="text-sm text-muted-foreground">1. Zeskanuj kod QR telefonem</p>
                            <p class="text-sm text-muted-foreground">2. System sam wykryje Twój telefon</p>
                        </div>
                        <div class="shrink-0">
                            <div class="p-4 bg-white rounded-lg border-2 border-primary/20">
                                <img src="@/assets/images/qr.png" alt="Skanuj telefonem" width="140" height="140" />
                            </div>
                            <p class="text-xs text-center text-muted-foreground mt-2">Zeskanuj kodem QR</p>
                        </div>
                    </div>
                </div>
                <slot name="results" :searchQuery="searchQuery"></slot>
            </div>
        </template>
    </PageModal>
</template>

<script setup>
import { X, Search } from 'lucide-vue-next'
import { ref } from 'vue'

const props = defineProps({
    isOpen: {
        type: Boolean,
        default: false
    },
    title: {
        type: String,
        default: 'Sprawdź kompatybilność telefonu'
    },
    description: {
        type: String,
        default: 'Upewnij się, że Twój telefon obsługuje karty eSIM lub fizyczne karty SIM przed zakupem'
    },
    placeholder: {
        type: String,
        default: 'Wpisz model telefonu (np. iPhone 14 Pro)'
    }
})

const searchQuery = ref('')

const emit = defineEmits(['update:isOpen', 'close', 'check'])

const close = () => {
    emit('update:isOpen', false)
    emit('close')
}

const handleCheck = () => {
    emit('check', searchQuery.value)
}
</script>
