<template>
    <div>
        <UPageCard class="rounded-[32px]">
            <div>
            <div class="flex flex-col gap-6">
                <!-- TITLE WITH ICON -->
                <div class="flex items-start gap-3">
                    <div class="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" class="text-secondary" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" class="text-secondary" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div>
                        <h3 class="font-onest text-[24px] font-bold leading-[130%] text-[#1C337F]">{{ $t('configurator.step2.title') }}</h3>
                    </div>
                </div>

                <!-- INFO ALERT -->
                <div class="flex flex-row gap-2">
                    <div class="bg-[#F9F5F0] rounded-xl py-[10px] px-3 flex gap-1 w-full">
                        <svg class="size-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                        </svg>
                        <div>
                            <p class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                {{ $t('configurator.step2.youCanSelectMultipleCountriesShowCardsWorkingInAllSelectedLocations') }}
                            </p>
                        </div>
                    </div>
                </div>

                <!-- SELECTED COUNTRIES -->
                <div v-if="selectedCountries.length > 0" class="flex flex-col gap-2 bg-primary-50 rounded-xl p-4">
                    <h3 class="font-onest text-[14px] font-medium text-primary">{{ $t('configurator.step2.selectedCountries') }} ({{
                        selectedCountries.length }}):</h3>
                    <div class="flex flex-row gap-2 flex-wrap">
                        <UBadge v-for="item in selectedCountriesLabels" :key="item.value" color="primary"
                            variant="subtle" size="md" class="cursor-pointer !border-[#1C337F] !bg-[#E8EAF2] !text-[#1C337F]">
                            <span>{{ item.label }}</span>
                            <X class="size-3 ml-1" @click.stop="removeItem(item.value)" />
                        </UBadge>
                    </div>
                </div>

                <!-- POPULAR DIRECTIONS -->
                <div class="flex flex-col gap-2">
                    <h3 class="font-onest text-[16px] font-semibold leading-[150%] text-primary">{{ $t('configurator.step2.mostPopularDirections') }}</h3>
                    <div class="grid grid-cols-2 gap-3">
                        <button
                            v-for="item in items.filter(item => item.popular)"
                            :key="item.value"
                            type="button"
                            @click="toggleItem(item)"
                            :class="[
                                'flex items-center justify-center gap-2 h-14 py-5 px-4 rounded-[24px] transition-all cursor-pointer',
                                selectedCountries.includes(item.value)
                                    ? 'bg-[#1C337F] text-white'
                                    : 'bg-white text-[#1C337F]'
                            ]"
                            :style="selectedCountries.includes(item.value)
                                ? 'border: 2px solid #1C337F; box-shadow: 0 0 0 4px #1C337F33;'
                                : 'border: 2px solid #1C337F;'"
                            @mouseenter="(e) => !selectedCountries.includes(item.value) && (e.target.style.cssText = 'border: 2px solid #101E4C !important; color: #101E4C; background: white; box-shadow: 0 0 0 4px #1C337F33;')"
                            @mouseleave="(e) => !selectedCountries.includes(item.value) && (e.target.style.cssText = 'border: 2px solid #1C337F; color: #1C337F; background: white;')"
                        >
                            <span class="text-xl">{{ item.flag }}</span>
                            <span class="font-onest text-[14px] font-semibold leading-[130%]">{{ item.label }}</span>
                        </button>
                    </div>
                </div>

                <!-- SEPARATOR with "lub" text -->
                <div class="relative flex items-center">
                    <div class="flex-1 border-t border-[#E5E7EB]"></div>
                    <span class="px-4 font-onest text-[14px] font-normal leading-[150%] text-muted-foreground">{{ $t('configurator.step2.or') }}</span>
                    <div class="flex-1 border-t border-[#E5E7EB]"></div>
                </div>

                <!-- ALL COUNTRIES -->
                <div class="flex flex-col gap-2">
                    <h3 class="font-onest text-[14px] font-semibold text-primary">{{ $t('configurator.step2.allCountries') }} ({{ items.length }})</h3>
                    <div class="flex items-center flex-col gap-2">
                        <!-- SEARCH INPUT -->
                        <div class="input-icon-wrapper w-full">
                            <span class="input-leading-icon">
                                <Search class="size-4" />
                            </span>
                            <input
                                type="text"
                                class="input-base input-md input-has-leading-icon w-full input-rounded-xl"
                                placeholder="Szukaj kraju"
                                v-model="searchQuery"
                            />
                        </div>

                        <!-- SEARCH RESULTS -->
                        <div v-if="searchQuery.length > 0 && items.some(item => item.label.toLowerCase().includes(searchQuery.toLowerCase()))"
                            class="w-full border border-primary-200 rounded-xl p-1 overflow-y-auto max-h-[200px]">
                            <div class="flex flex-col px-2 gap-1">
                                <div v-for="item in items.filter(item => item.label.toLowerCase().includes(searchQuery.toLowerCase()))"
                                    :key="item.value" @click="addItem(item)"
                                    :class="selectedCountries.includes(item.value)
                                        ? 'flex flex-row items-center gap-2 bg-primary-50 rounded-lg py-2 px-2 w-full'
                                        : 'flex flex-row items-center gap-2 hover:bg-primary-50 cursor-pointer rounded-lg py-2 px-2 w-full transition-colors'">
                                    <CircleCheck class="size-4 text-primary flex-shrink-0"
                                        v-if="selectedCountries.includes(item.value)" />
                                    <span class="font-onest text-[14px] text-primary">{{ item.label }}</span>
                                </div>
                            </div>
                        </div>

                        <!-- NO RESULTS -->
                        <div v-else-if="searchQuery.length > 0 && !items.some(item => item.label.toLowerCase().includes(searchQuery.toLowerCase()))"
                            class="w-full border border-primary-200 rounded-xl p-4 flex items-center justify-center">
                            <span class="font-onest text-[14px] text-muted-foreground">{{ $t('configurator.step2.noCountriesFound')
                            }}</span>
                        </div>
                    </div>
                </div>

                <!-- USA SPECIFIC -->
                <div v-show="selectedCountries.includes(15)" class="flex flex-col gap-2">
                    <div class="flex flex-row gap-2 items-center">
                        <Info class="size-4 text-primary" />
                        <h3 class="font-onest text-[14px] font-medium text-primary">{{ $t('configurator.step2.whereYouPlanToUseTheCardInUSA') }}</h3>
                    </div>
                    <div class="flex flex-col">
                        <URadioGroup color="primary" variant="card" default-value="pro" class="w-full rounded-xl"
                            :items="whereItems" @update:model-value="setSelectedWhereUsage" />
                    </div>
                    <div class="bg-primary-50 rounded-[20px] py-3 px-4 flex gap-3">
                        <svg class="size-5 text-primary flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                        </svg>
                        <div>
                            <h4 class="font-onest text-[14px] font-semibold leading-[150%] text-[#1F2937]">
                                {{ $t('configurator.step2.selectAreaTypeToGetTheBestRecommendationsForUSA') }}
                            </h4>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </UPageCard>

        <!-- FOOTER IN SEPARATE CARD -->
        <UPageCard class="rounded-[32px] mt-4">
            <div class="flex items-start justify-between gap-4">
                <div>
                    <slot name="footer-left" />
                </div>
                <div>
                    <slot name="footer-right" />
                </div>
            </div>
        </UPageCard>
    </div>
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
        popular: country.popular,
        flag: country.flag || country.emoji || '🌍'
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
