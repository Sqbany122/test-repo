<template>
    <UPageCard class="rounded-3xl">
        <div class="flex flex-col gap-6">
            <!-- TITLE WITH ICON -->
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Sparkles class="size-6 text-secondary" />
                </div>
                <div>
                    <h3 class="font-onest text-[24px] font-bold leading-[130%] text-[#1C337F]">{{
                        $t('configurator.summaryStep.title') }}</h3>
                </div>
            </div>

            <h3 class="text-[14px] leading-[150%] text-primary">Znaleźliśmy 3 najlepsze opcje -
                porównaj i wybierz idealną dla siebie</h3>

            <!-- YOUR CHOICES -->
            <div class="flex flex-col gap-4 bg-primary-50 rounded-[20px] p-4" v-if="showFullRecommendations">
                <h3 class="font-onest text-[16px] font-semibold leading-[150%] text-primary">{{
                    $t('configurator.summaryStep.yourChoices') }}</h3>
                <div class="grid grid-cols-2 gap-4">
                    <!-- Phone -->
                    <div class="flex">
                        <div class="flex gap-2">
                            <Smartphone class="size-4 mt-1 text-primary flex-shrink-0" />
                            <div class="flex flex-col">
                                <span class="font-onest text-[12px] font-medium text-muted-foreground">{{
                                    $t('configurator.summaryStep.phone') }}</span>
                                <span class="font-onest text-[14px] font-normal text-primary">{{ phoneModel ||
                                    'Niepodano (wszystkie modele)' }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Countries -->
                    <div class="flex">
                        <div class="flex gap-2">
                            <MapPin class="size-4 mt-1 text-primary flex-shrink-0" />
                            <div class="flex flex-col">
                                <span class="font-onest text-[12px] font-medium text-muted-foreground">{{
                                    $t('configurator.summaryStep.countries') }}</span>
                                <span class="font-onest text-[14px] font-normal text-primary">{{ countriesText ||
                                    'Niepodano (wszystkie kraje)' }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Travel Time -->
                    <div class="flex">
                        <div class="flex gap-2">
                            <Calendar class="size-4 mt-1 text-primary flex-shrink-0" />
                            <div class="flex flex-col">
                                <span class="font-onest text-[12px] font-medium text-muted-foreground">{{
                                    $t('configurator.summaryStep.travelTime') }}</span>
                                <span class="font-onest text-[14px] font-normal text-primary">{{
                                    selectedDateDaysCount
                                        === 0 ? 'Domyślnie 30 dni' : `${selectedDateDaysCount} dni` }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Functions -->
                    <div class="flex">
                        <div class="flex gap-2">
                            <Target class="size-4 mt-1 text-primary flex-shrink-0" />
                            <div class="flex flex-col">
                                <span class="font-onest text-[12px] font-medium text-muted-foreground">{{
                                    $t('configurator.summaryStep.functions') }}</span>
                                <span class="font-onest text-[14px] font-normal text-primary">{{
                                    importantFunctionsText
                                    || 'Nie podano (wszystkie funkcje)' }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div v-else class="flex flex-row items-center justify-between gap-4 bg-primary-50 rounded-[20px] p-4">
                <div class="flex flex-col gap-2">
                    <h3 class="text-[16px] leading-[150%] text-black">{{
                        $t('configurator.summaryStep.yourChoices') }}</h3>
                    <div class="flex flex-row gap-6">
                        <div class="flex items-center gap-2">
                            <CardSim class="size-5 text-[#D9214E]" />
                            <span class="text-[14px] leading-[150%] text-black">
                                {{ phoneModel || 'Niepodano (wszystkie modele)' }}
                            </span>
                        </div>
                        <div class="flex items-center gap-2">
                            <TicketsPlane class="size-5 text-[#D9214E]" />
                            <span class="text-[14px] leading-[150%] text-black">
                                {{ countriesText || 'Niepodano (wszystkie kraje)' }}
                            </span>
                        </div>
                        <div class="flex items-center gap-2">
                            <CalendarDays class="size-5 text-[#D9214E]" />
                            <span class="text-[14px] leading-[150%] text-black">
                                {{ selectedDateDaysCount === 0 ? 'Domyślnie 30 dni' :
                                    `${formatDateRange(selectedDateRange)} (${selectedDateDaysCount} dni)` }}
                            </span>
                        </div>
                        <div class="flex items-center gap-2">
                            <Target class="size-5 text-[#D9214E]" />
                            <span class="text-[14px] leading-[150%] text-black">
                                {{ importantFunctionsText || 'Nie podano (wszystkie funkcje)' }}
                            </span>
                        </div>
                    </div>
                </div>
                <UButton @click="toggleFullRecommendations" class="w-[88px] h-[37px] text-[14px]" variant="outline"
                    color="primary">
                    Pokaż
                </UButton>
            </div>

            <div class="flex flex-row items-center gap-4">
                <span class="text-[14px] leading-[150%] text-primary font-semibold">Pokaż:</span>
                <UCheckbox label="Wszystkie rodzaje" />
                <UCheckbox label="Tylko karty eSim" />
                <UCheckbox label="Tylko SIM" />
            </div>

            <!-- TODO SECTIONS -->
            <div class="flex">
                <div class="grid grid-cols-4 gap-4">
                    <div class="flex flex-col gap-2">
                        <div class="flex flex-col gap-6 items-center justify-center mt-[174px]">
                            <span class="text-[14px] leading-[150%] text-primary">Rodzaj</span>
                            <span class="text-[14px] leading-[150%] text-primary">Transfer</span>
                            <span class="text-[14px] leading-[150%] text-primary">Czas ważności</span>
                            <span class="text-[14px] leading-[150%] text-primary">Kraje</span>
                            <span class="text-[14px] leading-[150%] text-primary">Operatorzy</span>
                            <span class="text-[14px] leading-[150%] text-primary">Funkcje</span>
                        </div>
                    </div>

                    <UPricingPlan class="rounded-xl !px-2 !py-4 !text-center" variant="outline"
                        v-for="product in recommendedProducts" :key="product.id">
                        <template #title>
                            <div class="flex flex-col items-center gap-2">
                                <img src="@/assets/images/verizon.png" class="w-[40px] h-[10px]" />
                                <span class="text-[20px] leading-[150%] font-bold">{{ product.name }}</span>
                            </div>
                        </template>
                        <template #description>
                            <span class="text-[20px] leading-[150%] text-[#D9214E]">{{ product.price }} zł</span>
                        </template>
                        <template #billing>

                        </template>
                        <template #features>
                            <div class="flex flex-col gap-6">
                                <span class="text-[14px] leading-[150%] text-black">{{ product.type }}</span>
                                <span class="text-[14px] leading-[150%] text-black">{{ product.dataAmount }}
                                    GB</span>
                                <span class="text-[14px] leading-[150%] text-black">{{ product.duration
                                    }}</span>
                                <span class="text-[14px] leading-[150%] text-black">{{ product.coverage
                                    }}</span>
                                <span class="text-[14px] leading-[150%] text-black">{{ product.operator
                                    }}</span>
                                <span class="text-[14px] leading-[150%] text-black">{{
                                    product.function }}</span>
                            </div>
                        </template>
                        <template #footer>
                            <UButton class="h-[40px]" variant="solid" color="blue" @click="handleAddToCart(product)">
                                <ShoppingCart class="size-4" />
                                <span class="text-[14px] leading-[150%]">Kup teraz</span>
                            </UButton>
                            <UButton class="h-[40px] text-[14px] leading-[150%]" variant="ghost" color="primary">
                                Szczegóły
                            </UButton>
                        </template>
                    </UPricingPlan>
                </div>
            </div>


            <div class="flex flex-col gap-2">
                <div class="bg-[#F9F5F0] rounded-xl py-[10px] px-3 flex gap-1">
                    <Info class="size-5 text-primary flex-shrink-0" />
                    <div>
                        <h4 class="font-onest text-[14px] font-semibold leading-[150%] text-[#1F2937] mb-1">
                            Dlaczego polecamy "USA Unlimited"?
                        </h4>
                        <ul class="list-disc list-inside space-y-1">
                            <li class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                Najlepszy stosunek jakości do ceny w Twojej kategorii
                            </li>
                            <li class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                Pokrywa wszystkie wybrane przez Ciebie kraje
                            </li>
                            <li class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                Idealny okres ważności dla Twojej podróży (8 dni)
                            </li>
                            <li class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                Obsługuje funkcję hotspot - podzielisz się internetem
                            </li>
                            <li class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                Optymalne pokrycie dla miast w USA
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-row items-center justify-center gap-3">
                <!-- View All Products Button -->
                <UButton @click="findProducts" variant="outline" color="red">
                    <span>{{ $t('configurator.summaryStep.viewAllProducts') }}</span>
                    <ArrowRight class="size-4" />
                </UButton>
            </div>
        </div>
    </UPageCard>
    <ProductsCartDrawer :isOpen="isDrawerOpen" @close="isDrawerOpen = false" />
</template>

<script setup>
import { useConfiguratorStore } from '@/stores/configurator'
import { useCountriesQuery } from '@/services/product/useCountriesQuery'
import { useImportantFunctionsQuery } from '@/services/configurator/useImportantFunctionsQuery'
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Sparkles, Smartphone, MapPin, Calendar, Target, CardSim, TicketsPlane, CalendarDays, ShoppingCart } from 'lucide-vue-next'
import { useProductsFiltersStore } from '@/stores/productsFilters'
import { getLocalTimeZone } from '@internationalized/date'
import { getProductsCollection } from '@/services/product/getProductsCollection'

const configuratorStore = useConfiguratorStore()
const { configurator } = storeToRefs(configuratorStore)
const router = useRouter()

const productsFiltersStore = useProductsFiltersStore()
const { setFilters } = productsFiltersStore
const showFullRecommendations = ref(false)
const isDrawerOpen = ref(false)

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
const { data: recommendedProducts, isLoading: recommendedProductsLoading, error: recommendedProductsError } = getProductsCollection()


// Computed properties for configuration data
const phoneModel = computed(() => configurator.value.data.phoneModel)
const selectedCountries = computed(() => configurator.value.data.selectedCountries)
const selectedDateDaysCount = computed(() => configurator.value.data.selectedDateDaysCount)
const selectedImportantFunctions = computed(() => configurator.value.data.selectedImportantFunctions)
const selectedWhereUsage = computed(() => configurator.value.data.selectedWhereUsage)
const selectedDateRange = computed(() => configurator.value.data.selectedDateRange)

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

// Format date range as "day.month - day.month.year"
const formatDateRange = (dateRange) => {
    if (!dateRange.start || !dateRange.end) return ''

    const start = dateRange.start.toDate(getLocalTimeZone())
    const end = dateRange.end.toDate(getLocalTimeZone())

    const startDay = start.getDate()
    const startMonth = start.getMonth() + 1

    const endDay = end.getDate()
    const endMonth = end.getMonth() + 1
    const endYear = end.getFullYear()

    return `${startDay}.${startMonth} - ${endDay}.${endMonth}.${endYear}`
}

const handleAddToCart = async (product) => {
    isDrawerOpen.value = true
    await useCartStore().addItem(product)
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

const toggleFullRecommendations = () => {
    showFullRecommendations.value = !showFullRecommendations.value
}

//TESTING DATA - TODO: Remove this
const plans = ref([
    {
        title: 'Solo',
        description: 'Tailored for indie hackers.',
        price: '$249',
        features: [
            'One developer',
            'Lifetime access'
        ],
        button: {
            label: 'Buy now'
        }
    },
    {
        title: 'Startup',
        description: 'Best suited for small teams.',
        price: '$499',
        scale: true,
        features: [
            'Up to 5 developers',
            'Everything in Solo'
        ],
        button: {
            label: 'Buy now'
        }
    },
    {
        title: 'Organization',
        description: 'Ideal for larger teams and organizations.',
        price: '$999',
        features: [
            'Up to 20 developers',
            'Everything in Startup'
        ],
        button: {
            label: 'Buy now'
        }
    }
])
</script>
