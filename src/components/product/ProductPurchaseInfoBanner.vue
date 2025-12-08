<template>
    <div class="flex flex-col space-y-6">
        <UCard variant="solid" class="bg-primary p-6 mb-6">
            <div class="flex flex-row items-center gap-4">
                <Rocket class="size-8" />
                <div class="flex-1 flex-col">
                    <h3 class="text-lg font-medium">{{ $t('product.purchaseInfo.title') }}</h3>
                    <p class="text-sm">
                        {{ $t('product.purchaseInfo.description') }}
                    </p>
                </div>
                <UButton variant="solid" size="md" class="bg-card text-primary">{{ $t('product.purchaseInfo.learnMore')
                }}</UButton>
            </div>
        </UCard>
        <div class="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
            <div class="text-center">
                <Shield class="size-6 mx-auto mb-1 text-primary" />
                <p class="text-xs text-muted-foreground">{{ $t('product.purchaseInfo.guarantee') }}</p>
            </div>
            <div class="text-center">
                <Zap class="size-6 mx-auto mb-1 text-primary" />
                <p class="text-xs text-muted-foreground">{{ $t('product.purchaseInfo.activation') }}</p>
            </div>
            <div class="text-center">
                <Phone class="size-6 mx-auto mb-1 text-primary" />
                <p class="text-xs text-muted-foreground">{{ $t('product.purchaseInfo.support') }}</p>
            </div>
        </div>
        <div class="flex flex-col gap-4">
            <h3>Najczęściej zadawane pytania</h3>
            <UAccordion :items="items" />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { Rocket, Shield, Zap, Phone } from 'lucide-vue-next'

const items = ref([
    {
        label: 'Jak aktywować kartę?',
        content: 'Kartę fizyczną otrzymasz w ciągu 2-3 dni roboczych. Po włożeniu do telefonu, karta aktywuje się automatycznie. Instrukcje znajdują się w opakowaniu.'
    },
    {
        label: 'Kiedy rozpoczyna się okres ważności?',
        content: 'Okres ważności rozpoczyna się w momencie pierwszego połączenia z siecią w USA. Możesz aktywować kartę w dowolnym momencie po otrzymaniu.'
    },
    {
        label: 'Czy mogę doładować kartę?',
        content: 'Tak, możesz przedłużyć okres ważności lub doładować transfer danych w dowolnym momencie. Użyj funkcji "Szybkie doładowanie" w menu głównym.'
    },
    {
        label: 'Czy mój telefon jest kompatybilny?',
        content: 'Karta fizyczna działa w każdym odblokowanym telefonie. Upewnij się tylko, że Twój telefon nie jest zablokowany na operatora.'
    }
])
</script>