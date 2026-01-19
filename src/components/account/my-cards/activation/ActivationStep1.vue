<template>
    <div class="flex flex-col h-full justify-between">
        <div class="flex flex-row justify-between items-center mb-4">
            <div class="flex flex-col">
                <h2 class="text-[18px] font-bold">Nazwa karty i data aktywacji</h2>
                <span class="text-[14px] font-normal text-dark">W tym kroku możesz zmienić nazwę karty i wybrać datę
                    aktywacji </span>
            </div>

            <slot name="steps" />
        </div>
        <div class="grid grid-cols-2 gap-6">
            <div class="col-span-1 space-y-4">
                <UFormField label="Nazwa karty" help="Wpisz nazwę karty" required :ui="{ help: 'ml-2 text-[12px]' }">
                    <UInput class="w-full ring-1 ring-[#1C337F] rounded-xl h-[48px]" variant="ghost" color="primary"
                        :ui="{ base: 'h-[48px] rounded-xl' }" placeholder="Wakacje Hiszpania 2024" />
                </UFormField>
                <UFormField label="Data aktywacji karty" help="Wybierz datę aktywacji karty" required
                    :ui="{ help: 'ml-2 text-[12px]' }">
                    <UPopover :ui="{ content: 'w-full z-100 lg:min-w-[300px]' }">
                        <UButton color="neutral" variant="outline"
                            class="w-full gap-2 justify-start p-4 rounded-[20px] ring-1 ring-[#1C337F] border-none text-primary h-[48px]"
                            :class="{ 'text-muted-foreground': !form.activationDate }">
                            <template v-if="form.activationDate">
                                {{ dateFormatter.format(form.activationDate.toDate(getLocalTimeZone())) }}
                            </template>
                            <template v-else>
                                Wybierz datę aktywacji karty
                            </template>
                            <template #leading>
                                <Calendar class="size-4" />
                            </template>
                        </UButton>

                        <template #content>
                            <div class="w-full overflow-hidden rounded-[20px]" style="box-shadow: 0 0 0 4px #1C337F33;">
                                <UCalendar v-model="form.activationDate"
                                    class="p-6 !border-2 !border-[#1C337F] !rounded-[20px] !bg-white"
                                    :min-value="minDate" />
                            </div>
                        </template>
                    </UPopover>
                </UFormField>
            </div>
            <div class="col-span-1">
                <div class="bg-gray-50 p-4 rounded-lg flex gap-3 text-sm">
                    <p>Informacja: Zalecamy wybranie daty najpóźniej na dzień przed wylotem, by zainstalować kartę
                        na spokojnie.</p>
                </div>
            </div>
        </div>

        <USeparator class="my-4" />

        <div class="flex justify-between items-center">
            <slot name="footer-left" />
            <slot name="footer-right" />
        </div>
    </div>
</template>

<script setup>
import { reactive, watch, ref } from 'vue'
import { Calendar } from 'lucide-vue-next'
import { DateFormatter, getLocalTimeZone, today } from '@internationalized/date'

const form = reactive({
    cardName: 'Wakacje Hiszpania 2024',
    activationDate: null
})

const dateFormatter = new DateFormatter('pl-PL', {
    dateStyle: 'medium'
})

const minDate = today(getLocalTimeZone())

const emit = defineEmits(['update:isValid'])

watch(form, () => {
    emit('update:isValid', !!form.activationDate)
}, { deep: true, immediate: true })
</script>
