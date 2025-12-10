<template>
    <div class="min-h-screen bg-muted/30">
        <UContainer class="max-w-screen-lg mx-auto px-4">
            <!-- Loading State -->
            <div v-if="isLoading" class="flex items-center justify-center min-h-screen">
                <div class="text-center">
                    <div class="animate-spin rounded-full size-12 border-b-2 border-primary mb-4 mx-auto"></div>
                    <p class="text-muted-foreground">Ładowanie danych zamówienia...</p>
                </div>
            </div>

            <!-- Error State -->
            <div v-else-if="isError" class="flex items-center justify-center min-h-screen">
                <div class="text-center">
                    <div
                        class="inline-flex items-center justify-center size-16 rounded-full bg-red-100 dark:bg-red-900/20 mb-4">
                        <CircleAlert class="size-8 text-red-600" />
                    </div>
                    <h1 class="mb-2">Błąd przy ładowaniu zamówienia</h1>
                    <p class="text-muted-foreground mb-4">Nie udało się załadować danych zamówienia</p>
                    <UButton @click="navigateToHome">
                        <Home class="size-4 mr-2" />
                        <span>Powrót do strony głównej</span>
                    </UButton>
                </div>
            </div>

            <!-- Success State -->
            <div v-else-if="order">
                <div class="text-center mb-8">
                    <div
                        class="inline-flex items-center justify-center size-16 rounded-full bg-green-100 dark:bg-green-900/20 mb-4">
                        <CircleCheck class="size-8 text-green-600" />
                    </div>
                    <h1 class="mb-2">Dziękujemy za zakupy</h1>
                    <p class="text-muted-foreground">Twoje zamówienie zostało przyjęte i jest przetwarzane</p>
                </div>
                <div class="grid lg:grid-cols-3 gap-6">
                    <div class="lg:col-span-2 space-y-6">
                        <UCard class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl">
                            <template #header>
                                <div class="flex items-center justify-between">
                                    <div>
                                        <h3 class="mb-1">Numer zamówienia</h3>
                                        <p class="text-2xl font-mono">{{ order.orderNumber }}</p>
                                    </div>
                                    <UBadge variant="outline" class="w-fit">Opłacone</UBadge>
                                </div>
                            </template>
                        </UCard>
                        <UCard class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl">
                            <template #header>
                                <h3>Zamówione produkty</h3>
                            </template>
                            <div class="space-y-3 px-6 pb-6">
                                <div v-for="product in order.products" :key="product.id">
                                    <div class="flex gap-4">
                                        <div
                                            class="size-16 rounded-lg bg-muted flex items-center justify-center shrink-0">
                                            <Smartphone class="size-8 text-muted-foreground" />
                                        </div>
                                        <div class="flex-1 min-w-0">
                                            <div class="flex items-start justify-between gap-4 mb-1">
                                                <div class="flex-1">
                                                    <div class="flex items-center gap-2 mb-1">
                                                        <p class="font-medium">{{ product.name }}</p>
                                                        <UBadge variant="outline" class="w-fit">
                                                            {{ product.type }}
                                                        </UBadge>
                                                    </div>
                                                    <p class="text-sm text-muted-foreground">{{ product.location }} • {{
                                                        product.duration }}
                                                    </p>
                                                </div>
                                                <p class="font-medium shrink-0">{{ product.price }} zł</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </UCard>
                        <UCard
                            class="text-card-foreground flex flex-col gap-6 rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-background">
                            <template #header>
                                <div class="flex items-start gap-3">
                                    <div
                                        class="size-12 rounded-lg bg-primary flex items-center justify-center shrink-0">
                                        <CircleAlert class="size-6 text-primary-foreground" />
                                    </div>
                                    <div class="flex-1">
                                        <h3 class="mb-2">Produkty wymagają aktywacji</h3>
                                        <p class="text-sm text-muted-foreground">Aby korzystać z zakupionej karty SIM,
                                            musisz ją wcześniej aktywować</p>
                                    </div>
                                </div>
                            </template>
                            <div class="space-y-4 px-6 pb-6">
                                <div class="flex items-start gap-3 p-3 rounded-lg bg-muted border">
                                    <Mail class="size-5 text-muted-foreground shrink-0 mt-0.5" />
                                    <div class="text-sm">
                                        <p class="font-medium mb-1">Potrzebujesz pomocy?</p>
                                        <p class="text-muted-foreground">Szczegółowe instrukcje aktywacji dla każdego
                                            modelu
                                            telefonu znajdziesz
                                            w emailu potwierdzającym zamówienie lub skontaktuj się z naszym wsparciem 7
                                            dni
                                            w tygodniu.</p>
                                    </div>
                                </div>
                            </div>
                        </UCard>
                    </div>
                    <div class="space-y-6">
                        <UCard class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl">
                            <template #header>
                                <h3>Dane kontaktowe</h3>
                            </template>
                            <div class="space-y-3 px-6 pb-6">
                                <div class="flex items-center gap-2">
                                    <User class="size-4 text-muted-foreground" />
                                    <p class="text-sm font-medium">{{ order.userData.firstName }} {{
                                        order.userData.lastName }}</p>
                                </div>
                                <div class="flex items-center gap-2">
                                    <Mail class="size-4 text-muted-foreground" />
                                    <p class="text-sm font-medium">{{ order.userData.email }}</p>
                                </div>
                                <div class="flex items-center gap-2">
                                    <Phone class="size-4 text-muted-foreground" />
                                    <p class="text-sm font-medium">{{ order.userData.phone }}</p>
                                </div>
                            </div>
                        </UCard>
                        <UCard class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl">
                            <template #header>
                                <h3>Dane dostawy</h3>
                            </template>
                            <div class="space-y-3 px-6 pb-6">
                                <div class="flex flex-row items-start gap-3">
                                    <Truck class="size-4 text-muted-foreground" />
                                    <div class="flex flex-col">
                                        <p class="text-md font-medium">Kurier DPD</p>
                                        <div class="text-muted-foreground space-y-0.5">
                                            <p>Polska</p>
                                            <p>{{ order.deliveryData.zip }} {{ order.deliveryData.city }}</p>
                                            <p>{{ order.deliveryData.street }}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </UCard>
                        <UCard class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl">
                            <template #header>
                                <h3>Metoda płatności</h3>
                            </template>
                            <div class="space-y-3 px-6 pb-6">
                                <div class="flex flex-row items-center gap-3">
                                    <CreditCard class="size-4 text-muted-foreground" />
                                    <p class="text-sm font-medium">Karta płatnicza</p>
                                </div>
                            </div>
                        </UCard>
                        <UCard class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl">
                            <template #header>
                                <h3>Podsumowanie zamówienia</h3>
                            </template>
                            <div class="space-y-3 px-6 pb-6">
                                <div class="flex flex-row justify-between">
                                    <p class="text-sm text-muted-foreground">Produkty</p>
                                    <p class="text-sm font-medium">{{ order.productsPrice.toFixed(2) }} zł</p>
                                </div>
                                <div class="flex flex-row justify-between">
                                    <p class="text-sm text-muted-foreground">Dostawa</p>
                                    <p class="text-sm font-medium">{{ order.deliveryPrice.toFixed(2) }} zł</p>
                                </div>
                                <USeparator />
                                <div class="flex flex-row justify-between">
                                    <p class="text-md">Razem</p>
                                    <p class="text-md font-medium">{{ order.finalPrice.toFixed(2) }} zł</p>
                                </div>
                            </div>
                        </UCard>
                        <UButton class="w-full gap-4" size="lg" @click="navigateToHome">
                            <Home class="size-4" />
                            <span>Powrót do strony głównej</span>
                        </UButton>
                    </div>
                </div>
            </div>
        </UContainer>
    </div>
</template>

<script setup>
import { CircleCheck, Smartphone, CircleAlert, Mail, User, Phone, Truck, CreditCard, Home } from 'lucide-vue-next'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useOrderQuery } from '@/services/order/useOrderQuery'

const router = useRouter()

const { data: order, isLoading, isError } = useOrderQuery()

const products = computed(() => order?.products)

const navigateToHome = () => {
    router.push('/')
}
</script>