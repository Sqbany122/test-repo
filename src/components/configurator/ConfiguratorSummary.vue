<template>
    <UPageCard class="rounded-3xl">
        <div class="flex flex-col gap-6">
            <!-- TITLE WITH ICON -->
            <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Sparkles class="size-6 text-secondary" />
                </div>
                <div>
                    <h3 class="font-onest text-[24px] font-bold leading-[130%] text-[#1C337F]">{{ $t('configurator.summaryStep.title') }}</h3>
                    <span class="font-onest text-[14px] font-normal leading-[150%] text-muted-foreground">{{ $t('configurator.summaryStep.description') }}</span>
                </div>
            </div>

            <!-- YOUR CHOICES -->
            <div class="flex flex-col gap-4 bg-primary-50 rounded-[20px] p-4">
                <h3 class="font-onest text-[16px] font-semibold leading-[150%] text-primary">{{ $t('configurator.summaryStep.yourChoices') }}</h3>
                <div class="grid grid-cols-2 gap-4">
                    <!-- Phone -->
                    <div class="flex">
                        <div class="flex gap-2">
                            <Smartphone class="size-4 mt-1 text-primary flex-shrink-0" />
                            <div class="flex flex-col">
                                <span class="font-onest text-[12px] font-medium text-muted-foreground">{{ $t('configurator.summaryStep.phone') }}</span>
                                <span class="font-onest text-[14px] font-normal text-primary">{{ phoneModel || 'Nie podano (wszystkie modele)' }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Countries -->
                    <div class="flex">
                        <div class="flex gap-2">
                            <MapPin class="size-4 mt-1 text-primary flex-shrink-0" />
                            <div class="flex flex-col">
                                <span class="font-onest text-[12px] font-medium text-muted-foreground">{{ $t('configurator.summaryStep.countries') }}</span>
                                <span class="font-onest text-[14px] font-normal text-primary">{{ countriesText || 'Nie podano (wszystkie kraje)' }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Travel Time -->
                    <div class="flex">
                        <div class="flex gap-2">
                            <Calendar class="size-4 mt-1 text-primary flex-shrink-0" />
                            <div class="flex flex-col">
                                <span class="font-onest text-[12px] font-medium text-muted-foreground">{{ $t('configurator.summaryStep.travelTime') }}</span>
                                <span class="font-onest text-[14px] font-normal text-primary">{{ selectedDateDaysCount === 0 ? 'Domyślnie 30 dni' : `${selectedDateDaysCount} dni` }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Functions -->
                    <div class="flex">
                        <div class="flex gap-2">
                            <Target class="size-4 mt-1 text-primary flex-shrink-0" />
                            <div class="flex flex-col">
                                <span class="font-onest text-[12px] font-medium text-muted-foreground">{{ $t('configurator.summaryStep.functions') }}</span>
                                <span class="font-onest text-[14px] font-normal text-primary">{{ importantFunctionsText || 'Nie podano (wszystkie funkcje)' }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- TODO SECTIONS -->
            <div class="flex flex-col gap-4 bg-primary-50 rounded-[20px] p-4">
                <p class="font-onest text-[14px] font-normal text-[#1F2937]">TODO: DOPASOWANE PAKIETY DLA CIEBIE</p>
            </div>

            <div class="flex flex-col gap-4 bg-primary-50 rounded-[20px] p-4">
                <p class="font-onest text-[14px] font-normal text-[#1F2937]">TODO: INFO BOX DLACZEGO POLECAMY</p>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-row items-center justify-between gap-3">
                <!-- View All Products Button -->
                <button
                    type="button"
                    class="flex items-center justify-center gap-2 h-[48px] px-6
                           rounded-[20px]
                           bg-[#1C337F] text-white
                           hover:bg-[#162865]
                           active:bg-[#132358]
                           font-medium
                           transition-all duration-200
                           cursor-pointer
                           w-4/6"
                    @click="findProducts"
                >
                    <span>{{ $t('configurator.summaryStep.viewAllProducts') }}</span>
                    <ArrowRight class="size-4" />
                </button>

                <!-- Start Over Button -->
                <button
                    type="button"
                    style="border: 2px solid #1C337F;"
                    class="flex items-center justify-center gap-2 h-[48px] px-6
                           rounded-[20px]
                           bg-transparent
                           text-[#1C337F]
                           hover:bg-[#1C337F] hover:text-white
                           font-medium
                           transition-all duration-200
                           cursor-pointer
                           w-2/6"
                    @click="startOver"
                >
                    {{ $t('configurator.summaryStep.startOver') }}
                </button>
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
