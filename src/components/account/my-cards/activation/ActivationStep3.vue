<template>
    <div class="flex flex-col h-full justify-between">
        <div class="flex flex-row justify-between items-center mb-4">
            <div class="flex flex-col">
                <h2 class="text-[18px] font-bold">Zakres podróży</h2>
                <span class="text-[14px] font-normal text-dark">Potwierdź informacje dotyczące podróży</span>
            </div>

            <slot name="steps" />
        </div>
        <div class="space-y-6">
            <h2 class="text-[16px] font-semibold">Czy wybrany pakiet obejmuje całą podróż?*</h2>
            <div class="space-y-4">
                <div class="space-y-3">
                    <div class="flex items-center gap-3">
                        <URadio v-model="form.travelScope" value="yes" label="Tak" />
                    </div>
                    <div class="flex items-center gap-3">
                        <URadio v-model="form.travelScope" value="no" label="Nie – jest szansa, że będę przedłużać" />
                    </div>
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
    travelScope: ''
})

const emit = defineEmits(['update:isValid'])

watch(form, () => {
    emit('update:isValid', !!form.travelScope)
}, { deep: true, immediate: true })
</script>
