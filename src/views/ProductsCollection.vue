<template>
    <div class="min-h-screen py-8 ">
        <div class="max-w-[1392px] mx-auto px-4">
            <div class="mb-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div>
                    <h1 class="mb-2 text-2xl font-medium text-black">{{ $t('productsCollection.title') }}</h1>
                    <p class="text-muted-foreground text-black">{{ $t('productsCollection.description') }}</p>
                </div>
            </div>
            <div class="flex gap-8">
                <aside class="hidden lg:block lg:w-64 shrink-0 bg-card p-6 rounded-xl min-w-[330px]">
                    <div class="space-y-4">
                        <h4 class="mb-4 text-primary text-[24px] font-semibold">{{
                            $t('productsCollection.filters.title') }}</h4>
                        <div class="space-y-6">
                            <PhoneCompatibilityFilter />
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
                        <USelectMenu class="w-[270px] h-[48px] px-4 py-2 bg-white rounded-xl" variant="solid"
                            v-model="sorting" :items="sortingOptions" value-key="id" :searchInput="false"
                            :ui="{ content: 'z-100 p-2 rounded-xl', item: 'text-primary' }">
                            <template #trailing>
                                <ChevronDown class="size-4 mr-2" />
                            </template>
                        </USelectMenu>
                    </div>
                    <AppliedFilters />
                    <div v-if="products.length === 0">
                        <div class="text-center py-12">
                            <div class="inline-flex items-center justify-center size-16 rounded-full bg-muted mb-4">
                                <ShoppingCart class="size-8 text-muted-foreground" />
                            </div>
                            <h3 class="mb-2">Brak wyników</h3>
                            <p class="text-muted-foreground mb-6">Nie znaleźliśmy produktów dokładnie spełniających
                                Twoje kryteria</p>
                            <div class="flex flex-col sm:flex-row gap-3 justify-center">
                                <UButton class="px-4" @click="clearFilters">
                                    <span>Wyczyść filtry</span>
                                </UButton>
                                <UButton class="gap-3 px-4" variant="outline" @click="navigateToProductsCreator">
                                    <Sparkles class="size-4 mr-2" />
                                    <span>Skorzystaj z kreatora</span>
                                </UButton>
                            </div>
                        </div>
                        <UAlert variant="outline" class="w-full ring ring-default mb-6">
                            <template #leading>
                                <TriangleAlert class="size-4 mr-2" />
                            </template>
                            <template #title>
                                <span class="text-lg text-muted-foreground">{{
                                    $t('productsCollection.empty.similarProducts.title') }}</span>
                            </template>
                            <template #description>
                                <span class="text-muted-foreground">{{
                                    $t('productsCollection.empty.similarProducts.description') }}</span>
                            </template>
                        </UAlert>
                        <UPageGrid v-if="!similarProductsLoading && !similarProductsError">
                            <div class="flex flex-col gap-3" v-for="product in similarProductsData" :key="product.id">
                                <ProductCard :product="product" @addToCart="handleAddToCart" />
                                <div class="p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                                    <p class="text-xs font-medium text-yellow-900 mb-2">Różnice od wybranych filtrów:
                                    </p>
                                    <ul class="list-disc list-inside text-xs text-yellow-900">
                                        <li>Dane: {{ product.dataAmount }} GB</li>
                                    </ul>
                                </div>
                            </div>
                        </UPageGrid>
                    </div>
                    <div v-else class="space-y-6">
                        <!-- Products Grid -->
                        <UPageGrid v-if="!isLoading && !error">
                            <div class="flex flex-col gap-4" v-for="product in products" :key="product.id">
                                <ProductCard :product="product" @addToCart="handleAddToCart" />
                            </div>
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
import { ShoppingCart, Sparkles, TriangleAlert, ChevronDown } from 'lucide-vue-next'
import ProductCard from '@/components/products/ProductCard.vue'
import PhoneCompatibilityFilter from '@/components/products/filters/PhoneCompatibilityFilter.vue'
import CheckboxFilter from '@/components/products/filters/CheckboxFilter.vue'
import ProductsCartDrawer from '@/components/products/ProductsCartDrawer.vue'
import { getProductsCollection } from '@/services/product/getProductsCollection'
import { getProductsFilters } from '@/services/product/getProductsFilters'
import { useProductsFiltersStore } from '@/stores/productsFilters'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

const router = useRouter()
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

const { data: similarProductsData, isLoading: similarProductsLoading, error: similarProductsError } = getProductsCollection()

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

const navigateToProductsCreator = () => {
    router.push('/configurator')
}
</script>