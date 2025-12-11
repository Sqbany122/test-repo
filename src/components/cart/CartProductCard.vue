<template>
    <UCard class="p-6">
        <div class="flex flex-row gap-4 mb-4">
            <div class="size-20 rounded-lg bg-muted flex items-center justify-center shrink-0">
                123123
            </div>
            <div class="flex flex-col w-full">
                <div class="flex flex-row justify-between w-full">
                    <div>
                        <h3 class="text-md mb-1">{{ product.name }}</h3>
                        <p class="text-sm text-muted-foreground mb-2">{{ product.location }} • {{ product.duration }}
                        </p>
                    </div>
                    <div>
                        <UBadge color="neutral" class="text-primary" variant="outline" size="md">
                            {{ product.type }}
                        </UBadge>
                    </div>
                </div>
                <div class="flex flex-col gap-2">
                    <UBadge v-if="product.sameCardForDifferentDevice" color="neutral" class="w-fit text-primary"
                        variant="outline" size="md">
                        <Smartphone class="size-3" />
                        {{ product.sameCardForDifferentDevice }}
                    </UBadge>
                    <div class="flex flex-wrap gap-2 mb-3">
                        <UBadge v-for="tag in product.tags" :key="tag" color="neutral" class="text-primary"
                            variant="outline" size="md">
                            {{ tag }}
                        </UBadge>
                    </div>
                </div>
                <div class="flex flex-row justify-between w-full">
                    <p class="text-xl">{{ product.price }} zł</p>
                    <UButton size="sm" color="outline" class="border-none text-red-500 hover:text-red-500"
                        @click="removeItem(product.cartItemId)">
                        <Trash2 class="size-4" />
                    </UButton>
                </div>
            </div>
        </div>
        <USeparator class="my-4" />
        <div class="flex flex-col w-full">
            <div class="flex flex-row items-center gap-2 mb-2">
                <Gift class="size-4" />
                <h3>{{ $t('cart.productCard.productAdditionalItems') }}</h3>
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
                <CartProductAdditionalItem :cartItemId="product.cartItemId" />
            </div>
        </div>
        <USeparator class="my-4" />
        <div class="w-full border border-dashed !border-black/50 rounded-xl bg-primary/5 p-3 flex flex-row gap-3">
            <div class="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <UserPlus class="size-6 text-primary/40" />
            </div>
            <div class="flex-1 flex-col">
                <h3 class="mb-1">{{ $t('cart.productCard.addSameCardTitle') }}</h3>
                <p class="text-sm text-muted-foreground">{{ $t('cart.productCard.addSameCardDescription', {
                    product:
                        product.name
                }) }}</p>
            </div>
            <UButton size="sm" class="rounded-md px-3 py-2 bg-card text-primary font-bold"
                @click="openCompatibilityModal">
                {{ $t('cart.productCard.addSameCardButton') }}
            </UButton>
        </div>
    </UCard>
    <CompatibilityModal v-model:isOpen="isCompatibilityModalOpen" @close="isCompatibilityModalOpen = false"
        @check="handleCheck">
        <template #results>
            <div v-if="phoneCompatibility && searchQueryModel" class="flex flex-col gap-6 mt-6">
                <div class="flex flex-row items-center gap-4">
                    <CircleCheck class="size-8 text-green-600" />
                    <div class="flex flex-col gap-1">
                        <h3 class="text-md font-semibold">Kompatybilny</h3>
                        <p class="text-sm text-muted-foreground">{{ searchQueryModel }}</p>
                    </div>
                </div>
                <div class="flex flex-row gap-2 bg-green-500/10 rounded-md p-4">
                    <CircleCheck class="size-4" />
                    <div class="flex flex-col gap-1">
                        <h3 class="text-sm">Twój telefon obsługuje tę kartę!</h3>
                        <p class="text-sm text-muted-foreground">{{ searchQueryModel }} jest kompatybilny z tym
                            produktem.</p>
                    </div>
                </div>
                <div class="flex flex-row items-center gap-2">
                    <UButton size="md" class="px-3 rounded-md w-2/3" @click="handleAddToCart">Dodaj kartę {{
                        product.name }}
                    </UButton>
                    <UButton size="md" class="px-3 rounded-md w-1/3" variant="outline" @click="openCompatibilityModal">
                        Sprawdź
                        inny</UButton>
                </div>
            </div>
            <div v-else-if="!phoneCompatibility && searchQueryModel" class="flex flex-col gap-6 pt-6 border-t">
                <div class="flex flex-row items-center gap-4">
                    <CircleX class="size-8 text-red-600" />
                    <div class="flex flex-col gap-1">
                        <h3 class="text-md font-semibold">Niekompatybilny</h3>
                        <p class="text-sm text-muted-foreground">{{ searchQueryModel }}</p>
                    </div>
                </div>
                <UAlert color="red" class="bg-red-500/10 rounded-md p-4">
                    <template #leading>
                        <CircleX class="size-4" />
                    </template>
                    <template #title>
                        <h3 class="text-sm">Ten telefon nie obsługuje tej karty</h3>
                    </template>
                    <template #description>
                        <p class="text-sm text-muted-foreground">{{ searchQueryModel }} nie wspiera technologii eSIM.
                            Poniżej znajdziesz kompatybilne alternatywy.</p>
                    </template>
                </UAlert>
                <h4 class="flex items-center gap-2">
                    <Sparkles class="size-5 text-primary" />
                    Polecane alternatywy dla {{ searchQueryModel }}
                </h4>
                <div class="space-y-3">
                    <ProductCardMinimal v-for="product in recommendedProductsData" :key="product.id" :product="product"
                        :handleAddToCart="handleAddToCart" />
                </div>
                <UButton variant="outline" class="w-50 rounded-md" @click="openCompatibilityModal">
                    Sprawdź inny telefon
                </UButton>
            </div>
        </template>
    </CompatibilityModal>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { Trash2, Gift, UserPlus, Smartphone, CircleCheck, CircleX, Sparkles } from 'lucide-vue-next'
import CompatibilityModal from '@/components/compatibility/CompatibilityModal.vue'
import { useProductsFiltersStore } from '@/stores/productsFilters'
import { getProductsCollection } from '@/services/product/getProductsCollection'
import ProductCardMinimal from '@/components/products/ProductCardMinimal.vue'
import { useAppToast } from '@/composables/useAppToast'

const props = defineProps({
    product: {
        type: Object,
        required: true
    }
})

const { showInfoToast } = useAppToast()

const removeItem = (cartItemId) => {
    useCartStore().removeItem(cartItemId)
}

// MODAL
const isCompatibilityModalOpen = ref(false)
const phoneCompatibility = ref(false)
const searchQueryModel = ref('')
const productsFiltersStore = useProductsFiltersStore()

const { data: recommendedProductsData, isLoading: recommendedProductsLoading, error: recommendedProductsError } = getProductsCollection()

const openCompatibilityModal = () => {
    isCompatibilityModalOpen.value = true
    phoneCompatibility.value = false
    searchQueryModel.value = ''
}

const handleCheck = (query) => {
    searchQueryModel.value = query
    if (query.toLowerCase() === 'iphone 13') {
        phoneCompatibility.value = true
    } else {
        phoneCompatibility.value = false
    }

}

const handleAddToCart = () => {
    useCartStore().addItem({ ...props.product, sameCardForDifferentDevice: searchQueryModel.value })
    productsFiltersStore.setPhoneFilter(searchQueryModel.value)
    isCompatibilityModalOpen.value = false
    showInfoToast(`Dodano ${props.product.name} dla ${searchQueryModel.value}`)
}
</script>