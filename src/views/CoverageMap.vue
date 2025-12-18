<template>
    <UContainer>
        <div class="text-center mb-8">
            <div class="inline-flex items-center justify-center size-16 rounded-full bg-primary/10 mb-4">
                <MapPin class="size-8 text-primary" />
            </div>
            <h1 class="mb-4 text-4xl">Mapa zasięgu operatorów</h1>
            <p class="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">Sprawdź pokrycie siecią 4G i 5G dla
                operatorów T-Mobile, AT&amp;T i Verizon w dowolnej lokalizacji w USA</p>
        </div>
        <UCard class="p-6 mb-8">
            <div class="flex flex-row gap-4 w-full justify-between mb-4">
                <UInput type="text" placeholder="Wpisz nazwę miasta (np. New York, Los Angeles, Chicago...)"
                    class="w-full bg-input-background" size="lg">
                    <template #leading>
                        <Search class="size-4 text-muted-foreground" />
                    </template>
                </UInput>
                <UButton class="gap-4 px-4">
                    <Search class="size-4" />
                    <span>Szukaj</span>
                </UButton>
            </div>
            <div class="flex flex-wrap gap-2">
                <span class="text-muted-foreground text-sm">Popularne miasta:</span>
                <div class="flex flex-wrap gap-2">
                    <UButton class="text-sm hover:bg-muted" variant="outline" size="sm" v-for="city in popularCities"
                        :key="city.name">
                        {{ city.name }}
                    </UButton>
                </div>
            </div>
        </UCard>
        <UCard class="p-6 mb-12">
            <div data-slot="card-content" class="px-6 [&amp;:last-child]:pb-6 py-16 text-center">
                <div class="inline-flex items-center justify-center size-20 rounded-full bg-muted mb-4">
                    <Globe class="size-10 text-muted-foreground" />
                </div>
                <h3 class="mb-2">Wyszukaj lokalizację</h3>
                <p class="text-muted-foreground mb-6 max-w-lg mx-auto">
                    Wpisz nazwę miasta w wyszukiwarce powyżej, aby sprawdzić dostępne pokrycie operatorów w wybranej
                    lokalizacji
                </p>
                <div class="flex flex-wrap gap-4 justify-center">
                    <UButton class="text-sm hover:bg-muted px-4" variant="outline" v-for="city in popularCities"
                        :key="city.name">
                        <MapPin class="size-4 mr-2" />
                        {{ city.name }}
                    </UButton>
                </div>
            </div>
        </UCard>
        <div class="grid md:grid-cols-3 gap-6">
            <UCard
                class="bg-card text-card-foreground flex flex-col rounded-xl hover:shadow-lg transition-shadow cursor-pointer px-6 py-6 text-center">
                <div class="inline-flex items-center justify-center size-14 rounded-full bg-primary/10 mb-4">
                    <Signal class="size-7 text-primary" />
                </div>
                <h3 class="mb-2">Automatyczny wybór sieci</h3>
                <p class="text-sm text-muted-foreground">Nasze karty automatycznie łączą się z najlepszym dostępnym
                    operatorem
                </p>
            </UCard>
            <UCard
                class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl hover:shadow-lg transition-shadow cursor-pointer px-6 py-6 text-center">
                <div class="inline-flex items-center justify-center size-14 rounded-full bg-primary/10 mb-4">
                    <Wifi class="size-7 text-primary" />
                </div>
                <h3 class="mb-2">5G w największych miastach</h3>
                <p class="text-sm text-muted-foreground mb-4">Dostęp do ultraszybkiego Internetu 5G w ponad 200 miastach
                    USA</p>
            </UCard>
            <UCard
                class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl hover:shadow-lg transition-shadow cursor-pointer px-6 py-6 text-center">
                <div class="inline-flex items-center justify-center size-14 rounded-full bg-primary/10 mb-4">
                    <MapPin class="size-7 text-primary" />
                </div>
                <h3 class="mb-2">Zasięg w całych USA</h3>
                <p class="text-sm text-muted-foreground mb-4">Pokrycie we wszystkich 50 stanach oraz Puerto Rico i
                    Wyspach
                    Dziewiczych</p>
            </UCard>
        </div>
    </UContainer>
</template>

<script setup>
import { MapPin, Search, Globe, Smartphone, Signal, Wifi } from 'lucide-vue-next'

const popularCities = [
    {
        name: 'New York'
    },
    {
        name: 'Los Angeles'
    },
    {
        name: 'Chicago'
    },
    {
        name: 'Houston'
    },
    {
        name: 'Miami'
    }
];
</script>