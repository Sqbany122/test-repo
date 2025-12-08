<template>
    <div class="min-h-screen py-8">
        <div class="max-w-screen-xl mx-auto px-4">
            <div class="mb-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div>
                    <h1 class="mb-2 text-2xl font-medium text-black">{{ $t('productsCollection.title') }}</h1>
                    <p class="text-muted-foreground text-black">{{ $t('productsCollection.description') }}</p>
                </div>
            </div>
            <div class="flex gap-8">
                <aside class="hidden lg:block lg:w-64 shrink-0">
                    <div class="space-y-6">
                        <div class="space-y-6">
                            <div>
                                <h4 class="mb-6 text-black">{{ $t('productsCollection.filters.title') }}</h4>
                            </div>
                        </div>
                        <div class="space-y-6">
                            <template v-for="filter in filters" :key="filter.key">
                                <CheckboxFilter :title="filter.title"
                                    @update:selectedFilters="updateSelectedFilters(filter.key, $event)"
                                    :options="filter.options" :selectedFilters="selectedFilters[filter.key] || []"
                                    :showInfo="filter.showInfo" :filterType="filter.filterType"
                                    :searchOptions="filter.searchOptions" :filterKey="filter.key" />
                            </template>
                        </div>
                        <UButton v-if="hasActiveFilters" variant="outline" class="w-full" @click="clearFilters">
                            Wyczyść filtry
                        </UButton>
                    </div>
                </aside>
                <div class="flex-1">
                    <div class="flex items-center gap-3 mb-6">
                        <div class="flex-1 flex items-center gap-3">
                            <span class="text-sm text-muted-foreground">{{
                                $t('productsCollection.productsList.totalCount', { count: products.length }) }}</span>
                        </div>
                        <USelectMenu class="w-44 px-4 py-2 bg-input-background" variant="ghost" v-model="sorting"
                            :items="sortingOptions" value-key="id" :searchInput="false" />
                    </div>
                    <AppliedFilters />
                    <div class="space-y-6">
                        <!-- Products Grid -->
                        <UPageGrid v-if="!isLoading && !error">
                            <template v-for="product in products" :key="product.id">
                                <ProductCard :product="product" @addToCart="handleAddToCart" />
                            </template>
                        </UPageGrid>
                        <div v-else-if="isLoading">
                            <h1>Loading...</h1>
                        </div>
                        <div v-else-if="error">
                            <h1>Error: {{ error.message }}</h1>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <ProductsCartDrawer :isOpen="isDrawerOpen" @close="isDrawerOpen = false" />
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import ProductCard from '@/components/products/ProductCard.vue'
import { getProductsCollection } from '@/services/product/getProductsCollection'
import CheckboxFilter from '@/components/products/filters/CheckboxFilter.vue'
import { getProductsFilters } from '@/services/product/getProductsFilters'
import ProductsCartDrawer from '@/components/products/ProductsCartDrawer.vue'
import { useProductsFiltersStore } from '@/stores/productsFilters'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

const i18n = useI18n()

const productsFiltersStore = useProductsFiltersStore()
const { filters: selectedFilters, hasActiveFilters } = storeToRefs(productsFiltersStore)

const isDrawerOpen = ref(false)

const sorting = ref('price-asc')
const sortingOptions = [
    {
        label: i18n.t('productsCollection.sorting.priceAsc'),
        id: 'price-asc'
    },
    {
        label: i18n.t('productsCollection.sorting.priceDesc'),
        id: 'price-desc'
    },
    {
        label: i18n.t('productsCollection.sorting.dataAmount'),
        id: 'dataAmount-desc'
    },
    {
        label: i18n.t('productsCollection.sorting.duration'),
        id: 'duration-desc'
    }
]
// Get products with filters and sorting (using reactive store filters)
const { data, isLoading, error, refetch } = getProductsCollection(selectedFilters, sorting)
const products = computed(() => data.value || [])

const { data: filtersData, isLoading: filtersLoading, error: filtersError } = getProductsFilters()
const filters = computed(() => filtersData.value || [])

const updateSelectedFilters = (filterKey, newSelectedFilters) => {
    productsFiltersStore.setFilters({ [filterKey]: newSelectedFilters })
}

// Watch for filter changes and refetch products
watch(selectedFilters, () => {
    refetch()
}, { deep: true })

// Watch for sorting changes and refetch products
watch(sorting, () => {
    refetch()
})

// Handle add to cart and open drawer
const handleAddToCart = () => {
    isDrawerOpen.value = true
}

const clearFilters = () => {
    productsFiltersStore.resetFilters()
}

</script>