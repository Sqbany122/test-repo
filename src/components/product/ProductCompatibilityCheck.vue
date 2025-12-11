<template>
    <UCard class="gap-6">
        <div class="flex flex-col gap-4 p-6">
            <div class="flex flex-row items-center gap-2">
                <Smartphone class="size-5" />
                <h3 class="text-md">{{ $t('product.compatibilityCheck.title') }}</h3>
            </div>

            <div class="flex flex-row gap-2">
                <UInput size="lg" class="w-full rounded-md" :placeholder="$t('product.compatibilityCheck.placeholder')"
                    variant="subtle" v-model="searchQuery">
                    <template #leading>
                        <Search class="size-4 text-muted-foreground" />
                    </template>
                </UInput>
                <UButton size="md" class="px-3 rounded-md" @click="checkCompatibility"
                    :disabled="searchQuery.length === 0">
                    {{ isLoading ? 'Sprawdzam...' :
                        $t('product.compatibilityCheck.checkButton') }}
                </UButton>
            </div>
            <div v-if="phoneCompatibility">
                <UAlert color="success" variant="subtle" class="text-muted-foreground">
                    <template #leading>
                        <CircleCheck class="size-4 text-primary" />
                    </template>
                    <template #title>
                        <span class="text-muted-foreground font-semibold">{{ phoneCompatibility.name }}</span>
                    </template>
                    <template #description>
                        <div class="space-y-3">
                            <div class="grid grid-cols-2 gap-3">
                                <div class="flex items-center gap-2 p-2 rounded bg-background">
                                    <Wifi v-if="phoneCompatibility.esim" class="size-4 text-green-600" />
                                    <WifiOff v-else class="size-4" />
                                    <div class="text-sm">
                                        <p class="font-medium">eSIM</p>
                                        <p class="text-xs">{{ phoneCompatibility.esim ? 'Wspierana' :
                                            'Niewspierana' }}</p>
                                    </div>
                                </div>
                                <div class="flex items-center gap-2 p-2 rounded bg-background">
                                    <CircleCheck v-if="phoneCompatibility.physical" class="size-4 text-green-600" />
                                    <CircleX v-else class="size-4 text-red-600" />
                                    <div class="text-sm">
                                        <p class="font-medium">Fizyczna SIM</p>
                                        <p class="text-xs">{{ phoneCompatibility.physical ?
                                            'Wspierana' : 'Niewspierana' }}</p>
                                    </div>
                                </div>
                            </div>
                            <div class="p-3 rounded bg-background border">
                                <div class="flex items-center gap-2 mb-2">
                                    <Network class="size-4 text-primary" />
                                    <p class="text-sm font-medium">Obsługa operatorów<span
                                            class="text-xs text-muted-foreground ml-2">({{
                                                phoneCompatibility.supportedOperators.length }} / {{
                                                phoneCompatibility.supportedOperators.length +
                                                phoneCompatibility.unsupportedOperators.length }} obsługiwanych)</span></p>
                                </div>
                                <div class="grid grid-cols-2 gap-3">
                                    <div class="space-y-1">
                                        <div class="flex items-center gap-1 text-xs"
                                            v-for="operator in phoneCompatibility.supportedOperators"
                                            :key="operator.id">
                                            <CircleCheck class="size-3 text-green-600 shrink-0" />
                                            <span>{{ operator.name }}</span>
                                        </div>
                                    </div>
                                    <div class="space-y-1">
                                        <div class="flex items-center gap-1 text-xs"
                                            v-for="operator in phoneCompatibility.unsupportedOperators"
                                            :key="operator.id">
                                            <CircleX class="size-3 text-muted-foreground shrink-0" />
                                            <span>{{ operator.name }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="space-y-1">
                                <p class="text-sm flex items-start gap-2">
                                    <span class="text-primary mt-0.5">•</span>
                                    <span>Upewnij się, że Twój telefon jest odblokowany (nie zablokowany na
                                        operatora).</span>
                                </p>
                            </div>
                            <div class="flex items-center justify-between p-2 rounded bg-card">
                                <div class="flex flex-row justify-between items-center w-full">
                                    <div class="text-sm">
                                        <p class="font-semibold">Gwarancja zwrotu</p>
                                        <p class="text-xs text-muted-foreground">Zwrot po weryfikacji przypadku</p>
                                    </div>
                                    <UBadge class="bg-card text-muted-foreground bg-muted rounded-md h-6">
                                        <p class="text-xs text-primary font-semibold">Warunkowo</p>
                                    </UBadge>
                                </div>
                            </div>
                            <p class="text-sm text-green-600 font-semibold">✓ Twój telefon jest kompatybilny z tym
                                produktem!</p>
                        </div>
                    </template>
                </UAlert>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { Search, Smartphone, CircleCheck, WifiOff, Wifi, CircleX, Network } from 'lucide-vue-next'
import { ref } from 'vue'
import { usePhoneCompatibilityQuery } from '@/services/compatibility/usePhoneCompatibilityQuery'

const searchQuery = ref('')

const { data: phoneCompatibility, isLoading, isError, error, refetch } = usePhoneCompatibilityQuery(searchQuery, { enabled: false })

const checkCompatibility = async () => {
    await refetch()
}
</script>