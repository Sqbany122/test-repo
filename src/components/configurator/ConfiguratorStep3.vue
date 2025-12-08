<template>
    <UPageCard class="rounded-3xl">
        <div>
            <div class="flex flex-col gap-6">
                <div>
                    <h3 class="text-xl font-bold">{{ $t('configurator.step3.title') }}</h3>
                    <span class="text-muted-foreground text-sm">{{ $t('configurator.step3.description') }}</span>
                </div>
                <div class="flex flex-col gap-2">
                    <UCheckbox :label="$t('configurator.step3.withoutDateLabel')"
                        :description="$t('configurator.step3.withoutDateDescription')"
                        class="w-full border rounded-xl p-4" :model-value="withoutDate"
                        @update:model-value="toggleWithoutDate" />
                    <UAlert v-if="withoutDate" color="neutral" variant="subtle"
                        :title="$t('configurator.step3.withoutDateProblem')"
                        :description="$t('configurator.step3.withoutDateProblemDescription')" />
                </div>
                <div v-if="!withoutDate" class="flex flex-col gap-2">
                    <span class="text-sm">{{ $t('configurator.step3.selectDateRange') }}</span>
                    <UPopover>
                        <UButton color="neutral" variant="outline" class="w-full gap-2 justify-start p-4">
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
                            <div class="w-full">
                                <UCalendar v-model="dateRange" class="p-2" :number-of-months="2" range />
                            </div>
                        </template>
                    </UPopover>
                    <UAlert v-if="dateRange.start && dateRange.end" color="neutral" variant="subtle"
                        :title="$t('configurator.step3.duration', { days: calculateDaysBetween })"
                        :description="$t('configurator.step3.durationDescription', { days: durationOptions.find(option => option.value >= calculateDaysBetween)?.value })">
                    </UAlert>
                    <UButton v-if="dateRange.start && dateRange.end" variant="outline" class="w-full"
                        @click="clearDates">
                        {{ $t('configurator.step3.clearDates') }}
                    </UButton>
                </div>
                <div class="flex flex-col gap-2">
                    <InfoBox :icon="Info" :title="$t('configurator.step3.importantInformation')">
                        <template #description>
                            <ul class="list-disc list-inside">
                                <li>{{ $t('configurator.step3.cardActivationDescription') }}</li>
                                <li>{{ $t('configurator.step3.cardValidityDescription') }}</li>
                                <li>{{ $t('configurator.step3.optionalStepDescription') }}</li>
                            </ul>
                        </template>
                    </InfoBox>
                </div>
            </div>
        </div>
        <slot name="footer" />
    </UPageCard>
</template>

<script setup>
import { Calendar, Info } from 'lucide-vue-next'
import { ref, shallowRef, computed, markRaw, toRaw, watch } from 'vue'
import { DateFormatter, getLocalTimeZone } from '@internationalized/date'
import InfoBox from '@/components/layout/InfoBox.vue'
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