<template>
    <div>
        <UCard class="rounded-[32px] p-6">
            <div>
                <div class="flex flex-col gap-6">
                    <!-- TITLE WITH ICON -->
                    <div class="flex items-center gap-3">
                        <div
                            class="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                            <Calendar class="size-5 text-secondary" />
                        </div>
                        <div>
                            <h3 class="font-onest text-[24px] font-bold leading-[130%] text-[#1C337F]">{{
                                $t('configurator.step3.title') }}</h3>
                        </div>
                    </div>

                    <!-- DATE RANGE PICKER -->
                    <div class="flex flex-col gap-3">
                        <span class="font-onest text-[16px] font-medium text-primary">{{
                            $t('configurator.step3.selectDateRange') }}</span>
                        <UPopover :ui="{ content: 'w-full z-100 lg:min-w-[680px]' }">
                            <UButton color="neutral" variant="outline"
                                class="w-full gap-2 justify-start p-4 rounded-[20px] ring-1 ring-[#1C337F] border-none text-primary"
                                :disabled="withoutDate">
                                <template v-if="dateRange.start">
                                    <template v-if="dateRange.end">
                                        {{ dateFormatter.format(dateRange.start.toDate(getLocalTimeZone())) }} - {{
                                            dateFormatter.format(dateRange.end.toDate(getLocalTimeZone())) }}
                                    </template>

                                    <template v-else>
                                        {{ dateFormatter.format(dateRange.start.toDate(getLocalTimeZone())) }}
                                    </template>
                                </template>
                                <template v-else>
                                    {{ $t('configurator.step3.selectDateRangePlaceholder') }}
                                </template>
                                <template #leading>
                                    <Calendar class="size-4" />
                                </template>
                            </UButton>

                            <template #content>
                                <div class="w-full overflow-hidden rounded-[20px]"
                                    style="box-shadow: 0 0 0 4px #1C337F33;">
                                    <UCalendar v-model="dateRange"
                                        class="p-6 !border-2 !border-[#1C337F] !rounded-[20px] !bg-white"
                                        :number-of-months="2" range :min-value="minDate" />
                                </div>
                            </template>
                        </UPopover>

                        <!-- DURATION INFO -->
                        <div v-if="dateRange.start && dateRange.end"
                            class="bg-[#DBEAFE] rounded-xl py-[10px] px-4 flex gap-1">
                            <div>
                                <h4 class="font-onest text-[14px] font-semibold leading-[150%] text-[#1F2937] mb-1">
                                    {{ $t('configurator.step3.duration', { days: calculateDaysBetween }) }}
                                </h4>
                                <p class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                    {{$t('configurator.step3.durationDescription', {
                                        days: durationOptions.find(option =>
                                            option.value >=
                                            calculateDaysBetween)?.value
                                    })}}
                                </p>
                            </div>
                        </div>

                        <UCheckbox :label="$t('configurator.step3.withoutDateLabel')" class="w-full mt-2"
                            :model-value="withoutDate" @update:model-value="toggleWithoutDate" />
                    </div>

                    <!-- INFO BOX -->
                    <div class="flex flex-col gap-2">
                        <div class="bg-[#F9F5F0] rounded-xl py-[10px] px-3 flex gap-1">
                            <Info class="size-5 text-primary flex-shrink-0" />
                            <div>
                                <h4 class="font-onest text-[14px] font-semibold leading-[150%] text-[#1F2937] mb-1">
                                    {{ $t('configurator.step3.importantInformation') }}
                                </h4>
                                <ul class="list-disc list-inside space-y-1">
                                    <li class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                        {{ $t('configurator.step3.cardActivationDescription') }}
                                    </li>
                                    <li class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                        {{ $t('configurator.step3.cardValidityDescription') }}
                                    </li>
                                    <li class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                        {{ $t('configurator.step3.optionalStepDescription') }}
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </UCard>

        <!-- FOOTER IN SEPARATE CARD -->
        <UCard class="rounded-[32px] mt-4 p-6">
            <div class="flex items-start justify-between gap-4">
                <div>
                    <slot name="footer-left" />
                </div>
                <div>
                    <slot name="footer-right" />
                </div>
            </div>
        </UCard>
    </div>
</template>

<script setup>
import { Calendar, Info } from 'lucide-vue-next'
import { ref, shallowRef, computed, markRaw, toRaw, watch } from 'vue'
import { DateFormatter, getLocalTimeZone, today } from '@internationalized/date'
import { useConfiguratorStore } from '@/stores/configurator'
import { storeToRefs } from 'pinia'

const configuratorStore = useConfiguratorStore()
const { configurator } = storeToRefs(configuratorStore)

// ONLY FOR TESTING DATA - TODO: Remove this
const durationOptions = [
    { value: 7, id: 1 },
    { value: 14, id: 2 },
    { value: 21, id: 3 },
    { value: 30, id: 4 },
    { value: 60, id: 5 },
    { value: 90, id: 6 },
]

const withoutDate = computed({
    get: () => configurator.value.data.withoutDate,
    set: (value) => configuratorStore.setData({ withoutDate: value })
})

const dateFormatter = new DateFormatter('pl-PL', {
    dateStyle: 'medium'
})

// Set minimum date to today (disable past dates)
const minDate = today(getLocalTimeZone())

const dateRange = ref({
    start: configurator.value.data.selectedDateRange.start ? toRaw(configurator.value.data.selectedDateRange.start) : null,
    end: configurator.value.data.selectedDateRange.end ? toRaw(configurator.value.data.selectedDateRange.end) : null
})

watch(dateRange, (newVal) => {
    configuratorStore.setData({
        selectedDateRange: {
            start: newVal.start ? markRaw(toRaw(newVal.start)) : null,
            end: newVal.end ? markRaw(toRaw(newVal.end)) : null
        }
    })

    if (newVal.start && newVal.end) {
        const startDate = newVal.start.toDate(getLocalTimeZone())
        const endDate = newVal.end.toDate(getLocalTimeZone())
        const daysDiff = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1
        configuratorStore.setData({ selectedDateDaysCount: daysDiff })
    } else {
        configuratorStore.setData({ selectedDateDaysCount: 0 })
    }
}, { deep: true })

const calculateDaysBetween = computed(() => {
    if (dateRange.value.start && dateRange.value.end) {
        const startDate = dateRange.value.start.toDate(getLocalTimeZone())
        const endDate = dateRange.value.end.toDate(getLocalTimeZone())
        return Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1
    }
    return 0
})

const clearDates = () => {
    dateRange.value = {
        start: null,
        end: null,
    }
}

const toggleWithoutDate = () => {
    configuratorStore.setData({ withoutDate: !withoutDate.value })
    clearDates()
}
</script>
