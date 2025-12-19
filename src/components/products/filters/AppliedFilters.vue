<template>
    <div v-show="hasActiveFilters || hasPhoneFilter" class="flex flex-wrap gap-x-6 gap-y-3 mb-6">
        <template v-if="hasActiveFilters" v-for="group in groupedFilterBadges" :key="group.filterKey">
            <div class="flex items-center gap-2">
                <span class="text-sm text-muted-foreground">{{ group.filterTitle }}:</span>
                <UBadge v-for="badge in group.badges" :key="`${group.filterKey}-${badge.value}`" color="primary"
                    variant="solid" size="md"
                    class="bg-card cursor-pointer !border-1 !border-[#1C337F] !text-[#1C337F] py-2 px-4 rounded-24">
                    <span>{{ badge.label }}</span>
                    <X class="size-4" @click.stop="removeFilter(group.filterKey, badge.value)" />
                </UBadge>
            </div>
        </template>
        <template v-if="hasPhoneFilter">
            <div class="flex items-center gap-2">
                <span class="text-sm text-muted-foreground">Telefon:</span>
                <UBadge @click="removePhoneFilter" size="md" class="cursor-pointer" variant="subtle">
                    {{ phone }}
                    <X class="size-3 ml-1" />
                </UBadge>
            </div>
        </template>
    </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import { X } from 'lucide-vue-next'
import { useProductsFiltersStore } from '@/stores/productsFilters'
import { getProductsFilters } from '@/services/product/getProductsFilters'

const productsFiltersStore = useProductsFiltersStore()
const { filters, hasActiveFilters, hasPhoneFilter, phone } = storeToRefs(productsFiltersStore)
const { setFilters } = productsFiltersStore

const { data: filtersData } = getProductsFilters()

// Group badges by filter type
const groupedFilterBadges = computed(() => {
    if (!filtersData.value) return []

    const groups = []

    // Loop through each filter key (location, type, duration, etc.)
    Object.entries(filters.value).forEach(([filterKey, selectedValues]) => {
        if (selectedValues.length === 0) return

        // Find the corresponding filter definition in filtersData
        const filterDef = filtersData.value.find(f => f.key === filterKey)
        if (!filterDef) return

        // Get the options array (could be 'options' or 'searchOptions')
        let options = []

        if (filterDef.filterType.type === 'search') {
            options = filterDef.searchOptions
        } else {
            options = filterDef.options
        }

        // Create badges for this filter group
        const badges = []
        selectedValues.forEach(value => {
            const option = options.find(opt => opt.value === value)
            if (option) {
                badges.push({
                    value,
                    label: option.label
                })
            }
        })

        if (badges.length > 0) {
            groups.push({
                filterKey,
                filterTitle: filterDef.title,
                badges
            })
        }
    })

    return groups
})

// Remove a specific filter value
const removeFilter = (filterKey, valueToRemove) => {
    const updatedValues = filters.value[filterKey].filter(v => v !== valueToRemove)
    setFilters({ [filterKey]: updatedValues })
}

const removePhoneFilter = () => {
    productsFiltersStore.removePhoneFilter()
}
</script>