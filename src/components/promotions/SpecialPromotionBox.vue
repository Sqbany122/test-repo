<template>
    <UCard class="bg-linear-to-br from-orange-500 to-red-500 text-white p-8 border-2 !border-black">
        <div class="flex items-start justify-between gap-6 flex-wrap">
            <div class="flex-1 min-w-[250px]">
                <div class="flex items-center gap-2 mb-3">
                    <UBadge color="neutral" class="text-white bg-white/20 font-semibold" variant="outline" size="md">
                        <Sparkles class="size-3 mr-1" />
                        Promocja specjalna
                    </UBadge>
                </div>
                <h2 class="text-white mb-3">Flash Sale - 25% rabatu!</h2>
                <p class="text-white/90 mb-4">Limitowana promocja na wybrane pakiety 30-dniowe. Tylko do końca
                    tygodnia!</p>
                <div class="flex items-center gap-4 text-sm text-white/80">
                    <div class="flex items-center gap-1">
                        <Clock class="size-4" />
                        Ważne do: 20.10.2025
                    </div>
                </div>
            </div>
            <div class="text-center">
                <div
                    class="inline-flex items-center justify-center size-24 rounded-full bg-white/20 backdrop-blur-sm border-2 !border-white/30 mb-4">
                    <Zap class="size-12 text-white" />
                </div>
                <div class="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 mb-4">
                    <p class="text-sm text-white/70 mb-1">Kod promocyjny</p>
                    <p class="text-2xl text-white tracking-wider">{{ code }}</p>
                </div>
                <div class="flex gap-2">
                    <UButton size="md" class="bg-card text-primary rounded-md font-semibold" @click="copyCode">
                        Skopiuj kod
                    </UButton>
                    <UButton size="md" class="bg-white/20 backdrop-blur-sm rounded-md font-semibold" @click="applyCode">
                        Zastosuj teraz
                    </UButton>
                </div>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { ref } from 'vue'
import { Sparkles, Clock, Zap } from 'lucide-vue-next'
import { useAppToast } from '@/composables/useAppToast'
import { useCartStore } from '@/stores/cart'

const { showInfoToast } = useAppToast()
const cartStore = useCartStore()
const code = ref('FLASH25')

const copyCode = () => {
    navigator.clipboard.writeText(code.value)
    showInfoToast(`Kod ${code.value} został skopiowany!`, 'Wklej go podczas finalizacji zamówienia')
}

const applyCode = () => {
    cartStore.setPromoCode(code.value)
    showInfoToast(`Kod ${code.value} został zastosowany!`, 'Rabat zostanie naliczony w koszyku')
}
</script>