<template>
    <div class="flex items-center justify-between mb-3">
        <h4 class="text-primary text-[18px]">
            Kompatybilność telefonu
        </h4>
        <Info class="size-4 cursor-pointer text-primary" />
    </div>
    <UButton v-if="!hasPhoneFilter" variant="outline" color="primary" class="w-full justify-start !ring-1"
        @click="openPhoneCompatibilityModal">
        <Smartphone class="size-4" />
        <span class="text-[16px] font-normal">Sprawdź telefon</span>
    </UButton>
    <UAlert v-else variant="info" class="w-full p-3 bg-muted/50 ring ring-default">
        <template #title>
            <div class="flex items-center gap-2">
                <CircleCheck class="size-4 text-primary" />
                <span class="text-muted-foreground">{{ phone }}</span>
            </div>
        </template>
        <template #description>
            <UButton class="w-full gap-3 bg-card text-primary font-semibold h-8" @click="removePhoneFilter">
                <X class="size-4" />
                <span class="text-md">Wyczyść</span>
            </UButton>
        </template>
    </UAlert>

    <CompatibilityModal v-model:isOpen="isPhoneCompatibilityModalOpen" @close="isPhoneCompatibilityModalOpen = false"
        @check="handleCheck">
        <template #results>
            <div v-if="phoneCompatibility" class="flex flex-col gap-6 mt-6">
                <div class="flex flex-row items-center gap-4">
                    <CircleCheck class="size-8 text-green-600" />
                    <div class="flex flex-col gap-1">
                        <h3 class="text-md font-semibold">Kompatybilny</h3>
                        <p class="text-sm text-muted-foreground">{{ phoneCompatibility.name }}</p>
                    </div>
                </div>

                <div class="grid md:grid-cols-2 gap-4">
                    <div class="flex items-center gap-3 p-4 rounded-lg border bg-card">
                        <Wifi v-if="phoneCompatibility.esim" class="size-6 text-green-600" />
                        <WifiOff v-else class="size-6 text-muted-foreground" />
                        <div>
                            <p class="font-medium">Karta eSIM</p>
                            <p class="text-sm text-muted-foreground">{{ phoneCompatibility.esim ? 'Obsługiwana' :
                                'Niewspierana'
                                }}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3 p-4 rounded-lg border bg-card">
                        <CircleCheck v-if="phoneCompatibility.physical" class="size-6 text-green-600" />
                        <CircleX v-else class="size-6 text-muted-foreground" />
                        <div>
                            <p class="font-medium">Karta fizyczna</p>
                            <p class="text-sm text-muted-foreground">{{ phoneCompatibility.physical ? 'Obsługiwana' :
                                'Niewspierana' }}</p>
                        </div>
                    </div>
                </div>

                <div class="p-3 rounded bg-background border">
                    <div class="flex items-center gap-2 mb-3">
                        <Network class="size-6 text-primary" />
                        <p class="text-md font-medium">Obsługa operatorów<span
                                class="text-sm font-semibold text-muted-foreground ml-2">({{
                                    phoneCompatibility.supportedOperators.length }} / {{
                                    phoneCompatibility.supportedOperators.length +
                                    phoneCompatibility.unsupportedOperators.length }} obsługiwanych)</span></p>
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div class="space-y-2">
                            <div class="flex items-center gap-1 text-xs"
                                v-for="operator in phoneCompatibility.supportedOperators" :key="operator.id">
                                <CircleCheck class="size-4 text-green-600 shrink-0" />
                                <span class="text-sm">{{ operator.name }}</span>
                            </div>
                        </div>
                        <div class="space-y-2">
                            <div class="flex items-center gap-1 text-xs"
                                v-for="operator in phoneCompatibility.unsupportedOperators" :key="operator.id">
                                <CircleX class="size-4 text-muted-foreground shrink-0" />
                                <span class="text-sm">{{ operator.name }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex items-center justify-between p-4 rounded-md bg-muted/50">
                    <div class="flex flex-row justify-between items-center w-full">
                        <div class="text-md">
                            <p class="font-semibold">Gwarancja zwrotu pieniędzy</p>
                            <p class="text-sm text-muted-foreground">100% zwrotu jeśli karta nie zadziała</p>
                        </div>
                        <UBadge class="bg-primary rounded-md h-6">
                            <p class="text-sm font-semibold">Tak</p>
                        </UBadge>
                    </div>
                </div>

                <div class="flex flex-row items-center gap-2">
                    <UButton size="md" class="px-3 rounded-md w-4/6" @click="handleConfirm">
                        Zastosuj i filtruj produkty
                    </UButton>
                    <UButton size="md" class="px-3 rounded-md w-2/6" variant="outline"
                        @click="openPhoneCompatibilityModal">
                        Sprawdź inny
                    </UButton>
                </div>
            </div>
            <div v-else-if="checkResult && !phoneCompatibility && !isLoading" class="mt-6 text-center">
                <p class="text-red-500 font-medium">Nie znaleziono telefonu o podanej nazwie.</p>
                <p class="text-sm text-muted-foreground mt-1">Spróbuj wpisać dokładną nazwę modelu.</p>
            </div>
            <div v-if="isLoading" class="mt-6 text-center text-muted-foreground">
                Sprawdzanie...
            </div>
        </template>
    </CompatibilityModal>
</template>

<script setup>
import { Smartphone, Info, CircleCheck, X, Wifi, WifiOff, CircleX, Network } from 'lucide-vue-next'
import { ref } from 'vue'
import { useProductsFiltersStore } from '@/stores/productsFilters'
import { storeToRefs } from 'pinia'
import CompatibilityModal from '@/components/compatibility/CompatibilityModal.vue'
import { usePhoneCompatibilityQuery } from '@/services/compatibility/usePhoneCompatibilityQuery'

const isPhoneCompatibilityModalOpen = ref(false)
const checkResult = ref(false)
const searchQueryModel = ref('')

const productsFiltersStore = useProductsFiltersStore()
const { hasPhoneFilter, phone } = storeToRefs(productsFiltersStore)

const { data: phoneCompatibility, isLoading, refetch } = usePhoneCompatibilityQuery(searchQueryModel, { enabled: false })

const openPhoneCompatibilityModal = () => {
    isPhoneCompatibilityModalOpen.value = true
    checkResult.value = false
    searchQueryModel.value = ''
}

const removePhoneFilter = () => {
    productsFiltersStore.removePhoneFilter()
}

const handleCheck = async (query) => {
    searchQueryModel.value = query
    checkResult.value = true
    await refetch()
}

const handleConfirm = () => {
    if (phoneCompatibility.value) {
        productsFiltersStore.setPhoneFilter(phoneCompatibility.value.name)
        isPhoneCompatibilityModalOpen.value = false
    }
}
</script>
