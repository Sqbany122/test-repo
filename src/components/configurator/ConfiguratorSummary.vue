<template>
    <UPageCard class="rounded-3xl">
        <div class="flex flex-col gap-6">
            <div class="flex items-center justify-center">
                <Sparkles class="size-8 text-primary" />
            </div>
            <div class="flex flex-col items-center text-center gap-2">
                <h3 class="text-md">{{ $t('configurator.summaryStep.title') }}</h3>
                <span class="text-muted-foreground text-md">{{ $t('configurator.summaryStep.description') }}</span>
            </div>

            <div class="flex flex-col gap-4 bg-muted/50 rounded-xl p-4">
                <h3 class="text-md">{{ $t('configurator.summaryStep.yourChoices') }}</h3>
                <div class="grid grid-cols-2 gap-2">
                    <div class="flex">
                        <div class="flex gap-2">
                            <Smartphone class="size-4 mt-1" />
                            <div class="flex flex-col">
                                <span class="text-muted-foreground">{{ $t('configurator.summaryStep.phone') }}</span>
                                <span>{{ phoneModel || 'Nie podano (wszystkie modele)' }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex">
                        <div class="flex gap-2">
                            <MapPin class="size-4 mt-1" />
                            <div class="flex flex-col">
                                <span class="text-muted-foreground">{{ $t('configurator.summaryStep.countries')
                                }}</span>
                                <span>{{ countriesText || 'Nie podano (wszystkie kraje)' }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex">
                        <div class="flex gap-2">
                            <Calendar class="size-4 mt-1" />
                            <div class="flex flex-col">
                                <span class="text-muted-foreground">{{ $t('configurator.summaryStep.travelTime')
                                }}</span>
                                <span>{{ selectedDateDaysCount === 0 ? 'Domyślnie 30 dni' : `${selectedDateDaysCount}
                                    dni` }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex">
                        <div class="flex gap-2">
                            <Target class="size-4 mt-1" />
                            <div class="flex flex-col">
                                <span class="text-muted-foreground">{{ $t('configurator.summaryStep.functions')
                                }}</span>
                                <span>{{ importantFunctionsText || 'Nie podano (wszystkie funkcje)' }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="flex flex-col gap-4 bg-muted/50 rounded-xl p-4">
                TODO: DOPASOWANE PAKIETY DLA CIEBIE
            </div>

            <div class="flex flex-col gap-4 bg-muted/50 rounded-xl p-4">
                TODO: INFO BOX DLACZEGO POLECAMY
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-row items-center justify-between gap-3">
                <UButton @click="findProducts" size="lg" class="w-4/6">
                    {{ $t('configurator.summaryStep.viewAllProducts') }}
                    <ArrowRight class="size-4 ml-2" />
                </UButton>
                <UButton @click="startOver" variant="outline" size="lg" class="w-2/6">
                    {{ $t('configurator.summaryStep.startOver') }}
                </UButton>
            </div>
        </div>
    </UPageCard>
</template>

<script setup>
import { useConfiguratorStore } from '@/stores/configurator'
import { useCountriesQuery } from '@/services/product/useCountriesQuery'
import { useImportantFunctionsQuery } from '@/services/configurator/useImportantFunctionsQuery'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Sparkles, Smartphone, MapPin, Calendar, Target } from 'lucide-vue-next'
import { useProductsFiltersStore } from '@/stores/productsFilters'

const configuratorStore = useConfiguratorStore()
const { configurator } = storeToRefs(configuratorStore)
const router = useRouter()

const productsFiltersStore = useProductsFiltersStore()
const { setFilters } = productsFiltersStore

const durationOptions = [
    { value: 0, id: 4 },
    { value: 7, id: 1 },
    { value: 14, id: 2 },
    { value: 21, id: 3 },
    { value: 30, id: 4 },
    { value: 60, id: 5 },
    { value: 90, id: 6 },
]

// Data queries
const { data: countries } = useCountriesQuery()
const { data: importantFunctions } = useImportantFunctionsQuery()

// Computed properties for configuration data
const phoneModel = computed(() => configurator.value.data.phoneModel)
const selectedCountries = computed(() => configurator.value.data.selectedCountries)
const selectedDateDaysCount = computed(() => configurator.value.data.selectedDateDaysCount)
const selectedImportantFunctions = computed(() => configurator.value.data.selectedImportantFunctions)
const selectedWhereUsage = computed(() => configurator.value.data.selectedWhereUsage)

// Get human-readable text for countries
const countriesText = computed(() => {
    if (!countries.value || selectedCountries.value.length === 0) {
        return 'Nie wybrano krajów'
    }

    const countryNames = selectedCountries.value
        .map(id => countries.value.find(c => c.value === id)?.label)
        .filter(Boolean)

    if (countryNames.length <= 3) {
        return countryNames.join(', ')
    }

    return `${countryNames.slice(0, 3).join(', ')} i ${countryNames.length - 3} więcej`
})

// Get important functions text
const importantFunctionsText = computed(() => {
    if (!importantFunctions.value || selectedImportantFunctions.value.length === 0) {
        return 'Nie wybrano funkcji (wszystkie karty)'
    }

    const functionNames = selectedImportantFunctions.value
        .map(id => importantFunctions.value.find(f => f.value === id)?.label)
        .filter(Boolean)

    return functionNames.join(', ')
})

// Start over - reset configurator
const startOver = () => {
    configuratorStore.resetConfigurator()
}

// Find products based on configuration
const findProducts = () => {
    // TESTING DATA - TODO: Remove this
    setFilters({
        location: selectedCountries.value,
        function: selectedImportantFunctions.value,
        coverage: selectedWhereUsage.value,
        duration: [durationOptions.find(option => option.value >= selectedDateDaysCount.value)?.id].filter(Boolean),
    })

    router.push({ name: 'products' })
}
</script>