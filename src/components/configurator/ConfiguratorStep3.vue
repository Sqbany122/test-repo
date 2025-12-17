<template>
    <div>
        <UPageCard class="rounded-[32px]">
            <div>
            <div class="flex flex-col gap-6">
                <!-- TITLE WITH ICON -->
                <div class="flex items-start gap-3">
                    <div class="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" class="text-secondary" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" class="text-secondary" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" class="text-secondary" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" class="text-secondary" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div>
                        <h3 class="font-onest text-[24px] font-bold leading-[130%] text-[#1C337F]">{{ $t('configurator.step3.title') }}</h3>
                        <span class="font-onest text-[14px] font-normal leading-[150%] text-muted-foreground">{{ $t('configurator.step3.description') }}</span>
                    </div>
                </div>

                <!-- WITHOUT DATE CHECKBOX -->
                <div class="flex flex-col gap-2">
                    <UCheckbox :label="$t('configurator.step3.withoutDateLabel')"
                        :description="$t('configurator.step3.withoutDateDescription')"
                        class="w-full border border-primary-200 rounded-[20px] p-4" :model-value="withoutDate"
                        @update:model-value="toggleWithoutDate" />

                    <div v-if="withoutDate" class="bg-[#F9F5F0] rounded-xl py-[10px] px-3 flex gap-1">
                        <svg class="size-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                        </svg>
                        <div>
                            <h4 class="font-onest text-[14px] font-semibold leading-[150%] text-[#1F2937] mb-1">
                                {{ $t('configurator.step3.withoutDateProblem') }}
                            </h4>
                            <p class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                {{ $t('configurator.step3.withoutDateProblemDescription') }}
                            </p>
                        </div>
                    </div>
                </div>

                <!-- DATE RANGE PICKER -->
                <div v-if="!withoutDate" class="flex flex-col gap-2">
                    <span class="font-onest text-[14px] font-medium text-primary">{{ $t('configurator.step3.selectDateRange') }}</span>
                    <UPopover>
                        <UButton color="neutral" variant="outline" class="w-full gap-2 justify-start p-4 rounded-[20px]">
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
                            <div class="w-full overflow-hidden rounded-[20px]" style="box-shadow: 0 0 0 4px #1C337F33;">
                                <UCalendar v-model="dateRange" class="p-6 !border-2 !border-[#1C337F] !rounded-[20px] !bg-white" :number-of-months="2" range />
                            </div>
                        </template>
                    </UPopover>

                    <!-- DURATION INFO -->
                    <div v-if="dateRange.start && dateRange.end" class="bg-[#F9F5F0] rounded-xl py-[10px] px-3 flex gap-1">
                        <svg class="size-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                        </svg>
                        <div>
                            <h4 class="font-onest text-[14px] font-semibold leading-[150%] text-[#1F2937] mb-1">
                                {{ $t('configurator.step3.duration', { days: calculateDaysBetween }) }}
                            </h4>
                            <p class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                {{ $t('configurator.step3.durationDescription', { days: durationOptions.find(option => option.value >= calculateDaysBetween)?.value }) }}
                            </p>
                        </div>
                    </div>

                    <!-- CLEAR BUTTON -->
                    <button
                        v-if="dateRange.start && dateRange.end"
                        type="button"
                        style="border: 2px solid #1C337F;"
                        class="flex items-center justify-center gap-2 whitespace-nowrap h-[48px] px-6
                               rounded-[20px]
                               bg-transparent
                               text-[#1C337F]
                               hover:bg-[#1C337F] hover:text-white
                               font-medium
                               transition-all duration-200
                               cursor-pointer
                               w-full"
                        @click="clearDates"
                    >
                        {{ $t('configurator.step3.clearDates') }}
                    </button>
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
        </UPageCard>

        <!-- FOOTER IN SEPARATE CARD -->
        <UPageCard class="rounded-[32px] mt-4">
            <div class="flex items-start justify-between gap-4">
                <div>
                    <slot name="footer-left" />
                </div>
                <div>
                    <slot name="footer-right" />
                </div>
            </div>
        </UPageCard>
    </div>
</template>

<script setup>
import { Calendar, Info } from 'lucide-vue-next'
import { ref, shallowRef, computed, markRaw, toRaw, watch } from 'vue'
import { DateFormatter, getLocalTimeZone } from '@internationalized/date'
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
        const daysDiff = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24))
        configuratorStore.setData({ selectedDateDaysCount: daysDiff })
    } else {
        configuratorStore.setData({ selectedDateDaysCount: 0 })
    }
}, { deep: true })

const calculateDaysBetween = computed(() => {
    if (dateRange.value.start && dateRange.value.end) {
        const startDate = dateRange.value.start.toDate(getLocalTimeZone())
        const endDate = dateRange.value.end.toDate(getLocalTimeZone())
        return Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24))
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
