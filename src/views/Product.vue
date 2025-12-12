<template>
    <div class="min-h-screen py-8">
        <div class="max-w-screen-xl mx-auto px-4">
            <div class="mb-6">
                <GoBackButton text="Wróć do sklepu" route="/products" />
            </div>
            <div class="grid lg:grid-cols-2 gap-12">
                <div>
                    <ProductMedia />
                    <div class="grid grid-cols-2 gap-4">
                        <ProductPropertyBox icon="signal" title="Transfer danych" :value="product.dataAmount" />
                        <ProductPropertyBox icon="calendar" title="Ważność" :value="product.duration" />
                        <ProductPropertyBox icon="map-pin" title="Lokalizacja" :value="product.location" />
                        <ProductPropertyBox icon="globe" title="Operator" :value="product.operator" />
                    </div>
                </div>
                <div>
                    <div class="mb-4">
                        <ProductHeader :name="product.name" :location="product.location" />
                    </div>
                    <div class="mb-6">
                        <div class="flex items-baseline gap-2 mb-2"><span class="text-4xl text-black">{{ product.price
                        }} zł</span><span class="text-muted-foreground">/ 7 dni</span></div>
                        <p class="text-sm text-muted-foreground">{{ $t('product.pricePerCard') }}</p>
                    </div>
                    <div v-if="product.variants && product.variants.length > 1" class="mb-6">
                        <ProductCardType :variants="product.variants" :selectedVariant="product.type" />
                    </div>
                    <div class="mb-6">
                        <h3 class="mb-3 text-black">{{ $t('product.whatIsIncluded') }}</h3>
                        <div class="space-y-2">
                            <ProductFeatureList v-if="product.dataAmount" :feature="product.dataAmount" />
                            <ProductFeatureList v-if="product.duration" :feature="product.duration" />
                            <ProductFeatureList v-if="product.function" :feature="product.function" />
                            <ProductFeatureList v-for="tag in product.tags" :key="tag" :feature="tag" />
                        </div>
                    </div>
                    <div class="mb-6">
                        <ProductCompatibilityCheck />
                    </div>
                    <USeparator class="mb-6" />
                    <div class="space-y-4 mb-6">
                        <ProductQuantitySelector :price="product.price" :quantity="quantity"
                            @update:quantity="quantity = $event" />
                        <AddToCartButton :handleAddToCart="handleAddToCart" :product="product" />
                        <ShareProduct />
                    </div>

                    <div class="space-y-6 mb-6">
                        <ProductPurchaseInfoBanner />
                    </div>
                </div>
            </div>
            <div class="mt-12">
                <ProductReviews :productId="route.params.id" :productName="product.name" />
            </div>
            <div class="mt-16 max-w-4xl mx-auto">
                <AllYouNeedToKnow />
            </div>
        </div>
    </div>
    <ProductsCartDrawer :isOpen="isDrawerOpen" @close="isDrawerOpen = false" />
</template>

<script setup>
import { useQuery } from '@tanstack/vue-query'
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import ProductPropertyBox from '@/components/product/ProductPropertyBox.vue'
import ProductMedia from '@/components/product/ProductMedia.vue'
import ProductHeader from '@/components/product/ProductHeader.vue'
import ProductFeatureList from '@/components/product/ProductFeatureList.vue'
import GoBackButton from '@/components/layout/GoBackButton.vue'
import AddToCartButton from '@/components/product/AddToCartButton.vue'
import ProductsCartDrawer from '@/components/products/ProductsCartDrawer.vue'
import ProductCardType from '@/components/product/ProductCardType.vue'
import ProductReviews from '@/components/product/ProductReviews.vue'
import AllYouNeedToKnow from '@/components/product/AllYouNeedToKnow.vue'

const route = useRoute()

const quantity = ref(1)

const isDrawerOpen = ref(false)

const handleAddToCart = async () => {
    // Add the product to cart based on quantity
    await useCartStore().addItem(product.value, quantity.value)

    isDrawerOpen.value = true
}

const { data: productData, isLoading: isProductLoading, error: productError } = useQuery({
    queryKey: computed(() => ['product', route.params.id]),
    queryFn: async () => {
        const data = await fetch(`/test_api/product_${route.params.id}.json`)
            .then(res => res.json())
        if (data.status === 'success') {
            return data.product
        } else {
            throw new Error('Failed to fetch product')
        }
    }
})

const product = computed(() => productData.value || {})
</script>