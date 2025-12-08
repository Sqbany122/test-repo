<template>
    <PageModal :isOpen="isOpen" @close="close">
        <template #header>
            <div class="flex flex-row items-start justify-between w-full">
                <div class="flex flex-col gap-1">
                    <h3 class="text-lg font-semibold">Sprawdź kompatybilność telefonu</h3>
                    <p class="text-sm text-muted-foreground">
                        Upewnij się, że Twój telefon obsługuje karty eSIM lub fizyczne karty SIM przed zakupem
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
                        <UInput size="lg" class="w-full rounded-md"
                            placeholder="Wpisz model telefonu (np. iPhone 14 Pro)" variant="subtle"
                            v-model="searchQuery">
                            <template #leading>
                                <Search class="size-4 text-muted-foreground" />
                            </template>
                        </UInput>
                        <UButton size="md" class="px-3 rounded-md" @click="checkCompatibility">Sprawdź</UButton>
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
                <div v-if="compatibilityCheckResult" class="flex flex-col border-t pt-6 mt-2 gap-6">
                    <div class="flex flex-row items-center gap-2">
                        <CircleCheck class="size-8 text-green-500" />
                        <div class="flex flex-col gap-1">
                            <h3 class="text-md">Kompatybilny</h3>
                            <p class="text-sm text-muted-foreground">{{ searchQuery }}</p>
                        </div>
                    </div>
                    <div class="flex flex-row gap-2 bg-green-500/10 rounded-md p-4">
                        <CircleCheck class="size-4" />
                        <div class="flex flex-col gap-1">
                            <h3 class="text-sm">Twój telefon obsługuje tę kartę!</h3>
                            <p class="text-sm text-muted-foreground">{{ searchQuery }} jest kompatybilny z tym
                                produktem.</p>
                        </div>
                    </div>
                    <div class="flex flex-row items-center gap-2">
                        <UButton size="md" class="px-3 rounded-md w-2/3" @click="handleAddToCart">Dodaj kartę {{
                            product.name }}
                        </UButton>
                        <UButton size="md" class="px-3 rounded-md w-1/3" variant="outline" @click="close">Sprawdź
                            inny</UButton>
                    </div>
                </div>
            </div>
        </template>
    </PageModal>
</template>

<script setup>
import { Tag, X, Search, CircleCheck } from 'lucide-vue-next'
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'

const props = defineProps({
    isOpen: {
        type: Boolean,
        default: false
    },
    product: {
        type: Object,
        required: true,
        validator: (value) => {
            return (
                value.name &&
                value.type &&
                value.location &&
                value.duration &&
                value.dataAmount &&
                value.coverage &&
                value.operator &&
                value.price !== undefined
            )
        }
    }
})

const searchQuery = ref('')
const compatibilityCheckResult = ref(false)

const emit = defineEmits(['update:isOpen', 'close'])

const close = () => {
    emit('update:isOpen', false)
    emit('close')
}

const checkCompatibility = () => {
    compatibilityCheckResult.value = true
}

const handleAddToCart = async () => {
    await useCartStore().addItem({ ...props.product, sameCardForDifferentDevice: searchQuery.value })
    emit('update:isOpen', false)
    close()
}
</script>
