<template>
    <UContainer class="max-w-screen-lg mx-auto px-4">
        <div class="text-center mb-12">
            <h1 class="mb-4 text-2xl">Sprawdź kompatybilność telefonu</h1>
            <p class="text-muted-foreground max-w-2xl mx-auto">Upewnij się, że Twój telefon obsługuje karty eSIM lub
                fizyczne karty SIM przed zakupem</p>
        </div>
        <UCard class="p-6 mb-8">
            <div class="flex flex-col gap-4">
                <div class="flex flex-row items-center gap-2">
                    <UInput size="lg" class="w-full rounded-md" placeholder="Wpisz model telefonu (np. iPhone 14 Pro)"
                        variant="subtle" v-model="searchQuery">
                        <template #leading>
                            <Search class="size-4 text-muted-foreground" />
                        </template>
                    </UInput>
                    <UButton size="md" class="px-3 rounded-md" @click="checkCompatibility" :disabled="!searchQuery">
                        Sprawdź
                    </UButton>
                </div>
                <USeparator />
                <div v-if="!isMobile" class="flex flex-col md:flex-row items-center gap-6">
                    <div>
                        <div class="flex flex-row gap-2 items-center">
                            <QrCode class="size-5" />
                            <h3 class="text-md">{{ $t('configurator.step1.scan') }}</h3>
                        </div>
                        <span class="text-muted-foreground text-sm">Zeskanuj kod QR swoim telefonem, odczytaj model
                            urządzenia i wpisz
                            go tutaj, aby sprawdzić kompatybilność</span>
                        <div class="flex flex-col gap-2 ml-4 mt-2">
                            <p class="text-muted-foreground text-sm">{{ $t('configurator.step1.scanStep1') }}</p>
                            <p class="text-muted-foreground text-sm">{{ $t('configurator.step1.scanStep2') }}</p>
                        </div>
                    </div>
                    <div class="flex flex-col items-center gap-2 shrink-0">
                        <div class="border-2 border-muted rounded-xl p-3">
                            <img src="@/assets/images/qr.png" :alt="$t('configurator.step1.scan')" width="180"
                                height="180" />
                        </div>
                        <p class="text-muted-foreground text-xs">{{ $t('configurator.step1.qrCodeText') }}</p>
                    </div>
                </div>
                <div v-else class="flex flex-col gap-2">
                    <UButton size="lg" class="gap-4 px-4 py-0 justify-center" variant="outline" @click="detectPhone">
                        <Scan class="size-5" />
                        <span class="text-sm">Wykryj automatycznie</span>
                    </UButton>
                </div>
            </div>
        </UCard>
        <UCard v-if="compatibilityResult" class="mb-8 gap-6 flex flex-col">
            <template #header>
                <div class="flex items-center gap-4">
                    <CircleCheck class="size-8 text-green-600" />
                    <div>
                        <h2 class="mb-1">Kompatybilny</h2>
                        <p class="text-muted-foreground">123123</p>
                    </div>
                </div>
            </template>
            <div class="flex flex-col gap-4 px-6 pb-6">
                <div class="grid md:grid-cols-2 gap-4">
                    <div class="flex items-center gap-3 p-4 rounded-lg border bg-card">
                        <Wifi v-if="phoneCompatibility.esim" class="size-6 text-green-600" />
                        <WifiOff v-else class="size-6 text-green-600" />
                        <div>
                            <p class="font-medium">Karta eSIM</p>
                            <p class="text-sm text-muted-foreground">{{ phoneCompatibility.esim ? 'Obsługiwana' :
                                'Niewspierana'
                                }}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3 p-4 rounded-lg border bg-card">
                        <CircleX v-if="!phoneCompatibility.physical" class="size-6 text-green-600" />
                        <CircleCheck v-else class="size-6 text-green-600" />
                        <div>
                            <p class="font-medium">Karta fizyczna</p>
                            <p class="text-sm text-muted-foreground">{{ phoneCompatibility.physical ? 'Obsługiwana' :
                                'Niewspierana' }}</p>
                        </div>
                    </div>
                </div>
                <div class="p-3 rounded bg-background border">
                    <div class="flex items-center gap-2 mb-3">
                        <Network class="size-6 text-primary" />
                        <p class="text-md font-medium">Obsługa operatorów<span
                                class="text-sm font-semibold text-muted-foreground ml-2">({{
                                    phoneCompatibility.supportedOperators.length }} / {{
                                    phoneCompatibility.supportedOperators.length +
                                    phoneCompatibility.unsupportedOperators.length }} obsługiwanych)</span></p>
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div class="space-y-2">
                            <div class="flex items-center gap-1 text-xs"
                                v-for="operator in phoneCompatibility.supportedOperators" :key="operator.id">
                                <CircleCheck class="size-4 text-green-600 shrink-0" />
                                <span class="text-sm">{{ operator.name }}</span>
                            </div>
                        </div>
                        <div class="space-y-2">
                            <div class="flex items-center gap-1 text-xs"
                                v-for="operator in phoneCompatibility.unsupportedOperators" :key="operator.id">
                                <CircleX class="size-4 text-muted-foreground shrink-0" />
                                <span class="text-sm">{{ operator.name }}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="flex items-center justify-between p-4 rounded-md bg-muted/50">
                    <div class="flex flex-row justify-between items-center w-full">
                        <div class="text-md">
                            <p class="font-semibold">Gwarancja zwrotu pieniędzy</p>
                            <p class="text-sm text-muted-foreground">100% zwrotu jeśli karta nie zadziała</p>
                        </div>
                        <UBadge class="bg-primary rounded-md h-6">
                            <p class="text-sm font-semibold">Tak</p>
                        </UBadge>
                    </div>
                </div>
            </div>
        </UCard>
        <UCard v-if="compatibilityResult" class="mb-8 gap-6 flex flex-col">
            <template #header>
                <div class="flex items-center gap-2">
                    <Sparkles class="size-5 text-primary" />
                    <div>
                        <h2>Polecane oferty dla Ciebie</h2>
                        <p class="text-sm text-muted-foreground mt-1">Najlepsze karty eSIM dopasowane do Twojego
                            telefonu</p>
                    </div>
                </div>
            </template>
            <div class="px-6 pb-6">
                <div class="grid md:grid-cols-3 gap-6 mb-6">
                    <div v-for="product in products" :key="product.id">
                        <ProductCard :product="product" @addToCart="handleAddToCart" />
                    </div>
                </div>
                <div class="flex flex-col items-center gap-2">
                    <UButton size="lg" variant="solid" color="primary" class="gap-4 justify-center w-fit mb-4"
                        @click="navigateToProductsCollection">
                        <span class="text-sm">Przejdź do ofert dopasowanych</span>
                    </UButton>
                    <UButton class="gap-4 justify-center w-fit" variant="outline" color="primary"
                        @click="navigateToProductsCollection">
                        <span class="text-sm">Zobacz wszystkie oferty</span>
                    </UButton>
                </div>
            </div>
        </UCard>
        <UCard v-if="!compatibilityResult" class="p-6 mb-8">
            <h3 class="mb-4">Dlaczego warto sprawdzić kompatybilność?</h3>
            <ul class="space-y-3">
                <li class="flex items-start gap-3">
                    <CircleCheck class="size-5 text-primary shrink-0 mt-0.5" />
                    <div>
                        <p class="font-medium">Uniknij problemów</p>
                        <p class="text-sm text-muted-foreground">Upewnij się, że karta będzie działać z Twoim
                            urządzeniem</p>
                    </div>
                </li>
                <li class="flex items-start gap-3">
                    <CircleCheck class="size-5 text-primary shrink-0 mt-0.5" />
                    <div>
                        <p class="font-medium">Wybierz odpowiedni typ</p>
                        <p class="text-sm text-muted-foreground">Dowiedz się czy Twój telefon obsługuje eSIM</p>
                    </div>
                </li>
                <li class="flex items-start gap-3">
                    <CircleCheck class="size-5 text-primary shrink-0 mt-0.5" />
                    <div>
                        <p class="font-medium">Poznaj ograniczenia</p>
                        <p class="text-sm text-muted-foreground">Otrzymaj informacje o ewentualnych ostrzeżeniach i
                            ryzykach</p>
                    </div>
                </li>
            </ul>
        </UCard>
        <div v-if="compatibilityResult" class="grid md:grid-cols-3 gap-4">
            <div class="flex items-center gap-2 text-sm justify-center">
                <Headphones class="size-4 text-primary" />
                <span class="text-muted-foreground">Wsparcie 7/7</span>
            </div>
            <div class="flex items-center gap-2 text-sm justify-center">
                <ShieldCheck class="size-4 text-primary" />
                <span class="text-muted-foreground">Gwarancja działania</span>
            </div>
            <div class="flex items-center gap-2 text-sm justify-center">
                <RefreshCw class="size-4 text-primary" />
                <span class="text-muted-foreground">Gwarancja zwrotu</span>
            </div>
        </div>
    </UContainer>
    <ProductsCartDrawer :isOpen="isDrawerOpen" @close="isDrawerOpen = false" />
</template>

<script setup>
import { Search, QrCode, Scan, CircleCheck, Wifi, WifiOff, CircleX, Network, Sparkles, Headphones, ShieldCheck, RefreshCw } from 'lucide-vue-next'
import { ref, computed } from 'vue'
import { useWindowSize } from '@vueuse/core'
import { usePhoneCompatibilityQuery } from '@/services/compatibility/usePhoneCompatibilityQuery'
import { getProductsCollection } from '@/services/product/getProductsCollection'
import { useRouter } from 'vue-router'
import { useProductsFiltersStore } from '@/stores/productsFilters'
import ProductsCartDrawer from '@/components/products/ProductsCartDrawer.vue'

const router = useRouter()
const { width } = useWindowSize()
const productsFiltersStore = useProductsFiltersStore()

const isDrawerOpen = ref(false)

const searchQuery = ref('')
const compatibilityResult = ref(false)
const isMobile = computed(() => width.value < 768)

const { data: phoneCompatibility, isLoading, isError, error, refetch } = usePhoneCompatibilityQuery(searchQuery, { enabled: false })
const { data: productsData, isLoading: productsLoading, error: productsError, refetch: productsRefetch } = getProductsCollection()
const products = computed(() => productsData.value || [])

const checkCompatibility = async () => {
    await refetch()
    compatibilityResult.value = true
    productsFiltersStore.setPhoneFilter(phoneCompatibility.value.name)
}

const detectPhone = () => {
    //TODO: Implement phone detection
    searchQuery.value = 'iPhone 14 Pro'
}

const navigateToProductsCollection = () => {
    router.push('/products')
}

const handleAddToCart = async (product) => {
    isDrawerOpen.value = true
}
</script>