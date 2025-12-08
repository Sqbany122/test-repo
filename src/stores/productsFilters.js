import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProductsFiltersStore = defineStore('productsFilters', () => {
    const filters = ref({
        location: [],
        type: [],
        duration: [],
        function: [],
        operator: [],
        coverage: [],
        dataAmount: [],
    })

    const setFilters = (newFilters) => {
        filters.value = { ...filters.value, ...newFilters }
    }

    const resetFilters = () => {
        filters.value = {
            location: [],
            type: [],
            duration: [],
            function: [],
            operator: [],
            coverage: [],
            dataAmount: [],
        }
    }

    const hasActiveFilters = computed(() => {
        return Object.values(filters.value).some(filterArray => filterArray.length > 0)
    })
    
    return {
        filters,
        setFilters,
        resetFilters,
        hasActiveFilters
    }
})