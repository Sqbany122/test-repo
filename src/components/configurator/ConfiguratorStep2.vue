<template>
    <UPageCard class="rounded-3xl">
        <div>
            <div class="flex flex-col gap-6">
                <div>
                    <h3 class="text-xl font-bold">{{ $t('configurator.step2.title') }}</h3>
                    <span class="text-muted-foreground text-sm">{{ $t('configurator.step2.description') }}</span>
                </div>
                <div v-if="selectedCountries.length > 0" class="flex flex-col gap-2 bg-muted rounded-xl p-4">
                    <h3 class="text-sm text-muted-foreground">{{ $t('configurator.step2.selectedCountries') }} ({{
                        selectedCountries.length }}):</h3>
                    <div class="flex flex-row gap-2 flex-wrap">
                        <UBadge v-for="item in selectedCountriesLabels" :key="item.value" color="primary"
                            variant="subtle" size="md" class="cursor-pointer">
                            <span>{{ item.label }}</span>
                            <X class="size-3 ml-1" @click.stop="removeItem(item.value)" />
                        </UBadge>
                    </div>
                </div>
                <div class="flex flex-col gap-2">
                    <h3 class="text-md font-bold">{{ $t('configurator.step2.mostPopularDirections') }}</h3>
                    <div class="grid grid-cols-2 gap-3">
                        <UCheckbox v-for="item in items.filter(item => item.popular)" :key="item.value" variant="card"
                            class="w-full cursor-pointer" :label="item.label"
                            :model-value="selectedCountries.includes(item.value)"
                            @update:model-value="toggleItem(item)" />
                    </div>
                </div>
                <USeparator :label="$t('configurator.step2.or')" :ui="{
                    label: 'text-lg font-semibold'
                }" />
                <div class="flex flex-col gap-2">
                    <h3 class="text-sm font-bold">{{ $t('configurator.step2.allCountries') }} ({{ items.length }})</h3>
                    <div class="flex items-center flex-col gap-2">
                        <UInput size="lg" class="w-full rounded-md" placeholder="Szukaj kraju" variant="subtle"
                            v-model="searchQuery">
                            <template #leading>
                                <Search class="size-4 text-muted-foreground" />
                            </template>
                        </UInput>
                        <div v-if="searchQuery.length > 0 && items.some(item => item.label.toLowerCase().includes(searchQuery.toLowerCase()))"
                            class="w-full border rounded-md p-1 overflow-y-auto max-h-[200px]">
                            <div class="flex flex-col px-2 gap-1">
                                <div v-for="item in items.filter(item => item.label.toLowerCase().includes(searchQuery.toLowerCase()))"
                                    :key="item.value" @click="addItem(item)"
                                    :class="selectedCountries.includes(item.value)
                                        ? 'flex flex-row items-center gap-2 bg-muted rounded-md py-2 px-2 w-full'
                                        : 'flex flex-row items-center gap-2 hover:bg-muted cursor-pointer rounded-md py-2 px-2 w-full'">
                                    <CircleCheck class="size-4 text-primary flex-shrink-0"
                                        v-if="selectedCountries.includes(item.value)" />
                                    <span class="text-sm">{{ item.label }}</span>
                                </div>
                            </div>
                        </div>
                        <div v-else-if="searchQuery.length > 0 && !items.some(item => item.label.toLowerCase().includes(searchQuery.toLowerCase()))"
                            class="w-full border rounded-md p-4 flex items-center justify-center">
                            <span class="text-sm text-muted-foreground">{{ $t('configurator.step2.noCountriesFound')
                            }}</span>
                        </div>
                    </div>
                </div>
                <div v-show="selectedCountries.includes(15)" class="flex flex-col gap-2">
                    <div class="flex flex-row gap-2 items-center">
                        <Info class="size-4" />
                        <h3 class="text-sm">{{ $t('configurator.step2.whereYouPlanToUseTheCardInUSA') }}</h3>
                    </div>
                    <div class="flex flex-col">
                        <URadioGroup color="primary" variant="card" default-value="pro" class="w-full rounded-xl"
                            :items="whereItems" @update:model-value="setSelectedWhereUsage" />
                    </div>
                    <UAlert color="info" variant="subtle"
                        :title="$t('configurator.step2.selectAreaTypeToGetTheBestRecommendationsForUSA')">

                    </UAlert>
                </div>
                <div class="flex flex-row gap-2">
                    <UAlert class="bg-muted py-2 px-4 text-muted-foreground"
                        :title="$t('configurator.step2.youCanSelectMultipleCountriesShowCardsWorkingInAllSelectedLocations')">
                    </UAlert>
                </div>
                <USeparator size="sm" />
            </div>
        </div>
        <slot name="footer" />
    </UPageCard>
</template>

<script setup>
import { Search, X, CircleCheck, Info } from 'lucide-vue-next'
import { ref, computed } from 'vue'
import { useCountriesQuery } from '@/services/product/useCountriesQuery'
import { useWhereUsageQuery } from '@/services/configurator/useWhereUsageQuery'
import { useConfiguratorStore } from '@/stores/configurator'
import { storeToRefs } from 'pinia'

const configuratorStore = useConfiguratorStore()
const { configurator } = storeToRefs(configuratorStore)

const { data: countries, isLoading: isLoadingCountries, isError: isErrorCountries } = useCountriesQuery()
const { data: whereUsage, isLoading: isLoadingWhereUsage, isError: isErrorWhereUsage } = useWhereUsageQuery()

const searchQuery = ref('')

// Use store directly as source of truth
const selectedCountries = computed({
    get: () => configurator.value.data.selectedCountries,
    set: (value) => configuratorStore.setData({ selectedCountries: value })
})

const selectedWhereUsage = computed({
    get: () => configurator.value.data.selectedWhereUsage,
    set: (value) => configuratorStore.setData({ selectedWhereUsage: value })
})

const items = computed(() => {
    if (!countries.value) return []
    return countries.value.map(country => ({
        label: country.label,
        value: country.value,
        popular: country.popular
    }))
})

const selectedCountriesLabels = computed(() => {
    return selectedCountries.value
        .map(id => items.value.find(item => item.value === id))
        .filter(Boolean)
})

const whereItems = computed(() => {
    if (!whereUsage.value) return []
    return whereUsage.value.map(item => ({
        label: item.label,
        description: item.description,
        value: item.value
    }))
})

// Toggle checkbox item
const toggleItem = (item) => {
    const currentSelection = [...selectedCountries.value]
    const index = currentSelection.indexOf(item.value)

    if (index > -1) {
        currentSelection.splice(index, 1)
    } else {
        currentSelection.push(item.value)
    }

    selectedCountries.value = currentSelection
}

// Add item from searchbar
const addItem = (item) => {
    if (!selectedCountries.value.includes(item.value)) {
        selectedCountries.value = [...selectedCountries.value, item.value]
    }
    searchQuery.value = ''
}

// Remove item from selected countries
const removeItem = (itemValue) => {
    selectedCountries.value = selectedCountries.value.filter(id => id !== itemValue)
}

// Set selected where usage
const setSelectedWhereUsage = (value) => {
    const currentSelection = [...selectedWhereUsage.value]
    const index = currentSelection.indexOf(value)

    // Clear array and add the new value (radio button behavior)
    currentSelection.length = 0
    currentSelection.push(value)

    selectedWhereUsage.value = currentSelection
}
</script>