<template>
    <div class="flex flex-col h-full justify-between">
        <div class="space-y-6">
            <h2 class="text-xl font-bold">Wymagane oświadczenia1</h2>
            <div class="space-y-4">
                <div class="flex items-start gap-3">
                    <UCheckbox v-model="form.statement1" />
                    <p class="text-sm">Rozumiem, że numer telefonu zostanie przydzielony dopiero w dniu aktywacji i nie
                        otrzymam go wcześniej*</p>
                </div>
                <div class="flex items-start gap-3">
                    <UCheckbox v-model="form.statement2" />
                    <p class="text-sm">Akceptuję, że po aktywacji nie przysługuje mi prawo do zwrotu bez podania
                        przyczyny. W razie zmiany planów (np. choroba, odwołany lot) zobowiązuję się do zgłoszenia tego
                        faktu do godziny 9:00 rano w dniu aktywacji*</p>
                </div>
                <div class="flex items-start gap-3">
                    <UCheckbox v-model="form.statement3" />
                    <p class="text-sm">Rozumiem, że wybrana przeze mnie karta działa wyłącznie w USA, opcjonalnie w
                        Meksyku i Kanadzie. Karta nie ma opłaconych usług na terenie Polski, Europy, Bahamów ani innych
                        krajów*</p>
                </div>
                <p class="text-xs text-muted-foreground">*Odpowiedź wymagana</p>
            </div>
        </div>

        <div class="mt-8 flex justify-between items-center">
            <slot name="footer-left" />
            <slot name="footer-right" />
        </div>
    </div>
</template>

<script setup>
import { reactive, watch } from 'vue'

const form = reactive({
    statement1: false,
    statement2: false,
    statement3: false
})

const emit = defineEmits(['update:isValid'])

watch(form, () => {
    const isValid = form.statement1 && form.statement2 && form.statement3
    emit('update:isValid', isValid)
}, { deep: true, immediate: true })
</script>
