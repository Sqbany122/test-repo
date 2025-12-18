<template>
    <div>
        <UPageCard class="rounded-[32px]">
            <div>
                <div class="flex flex-col gap-6">
                    <!-- TITLE WITH ICON -->
                    <div class="flex items-start gap-3">
                        <div
                            class="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                            <LayoutGrid class="size-5 text-secondary" />
                        </div>
                        <div>
                            <h3 class="font-onest text-[24px] font-bold leading-[130%] text-[#1C337F]">{{
                                $t('configurator.step4.title') }}</h3>
                        </div>
                    </div>
                    <!-- INFO ALERT -->
                    <div class="flex flex-col gap-2">
                        <div class="bg-[#F9F5F0] rounded-xl py-[10px] px-3 flex gap-1">
                            <Info class="size-5 text-primary flex-shrink-0" />
                            <div>
                                <p class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                    {{ $t('configurator.step4.selectImportantFunctionsDescription') }}
                                </p>
                            </div>
                        </div>
                    </div>
                    <!-- IMPORTANT FUNCTIONS CHECKBOXES -->
                    <div class="flex flex-col gap-4">
                        <h4 class="font-onest text-[18px] font-semibold leading-[150%] text-[#1C337F]">{{
                            $t('configurator.step4.importantFeaturesTitle') }}</h4>
                        <UCheckbox v-for="item in importantFunctionsItems" :key="item.value" :label="item.label"
                            :model-value="selectedImportantFunctions.includes(item.value)"
                            @update:model-value="toggleImportantFunction(item)" class="w-full" />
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
import { useImportantFunctionsQuery } from '@/services/configurator/useImportantFunctionsQuery'
import { computed, ref } from 'vue'
import { useConfiguratorStore } from '@/stores/configurator'
import { storeToRefs } from 'pinia'
import { LayoutGrid, Info } from 'lucide-vue-next'
const configuratorStore = useConfiguratorStore()
const { configurator } = storeToRefs(configuratorStore)
const selectedImportantFunctions = computed({
    get: () => configurator.value.data.selectedImportantFunctions,
    set: (value) => configuratorStore.setData({ selectedImportantFunctions: value })
})
const { data: importantFunctions, isLoading: isLoadingImportantFunctions, isError: isErrorImportantFunctions } = useImportantFunctionsQuery()
const importantFunctionsItems = computed(() => {
    if (!importantFunctions.value) return []
    return importantFunctions.value.map(item => ({
        label: item.label,
        description: item.description,
        value: item.value
    }))
})
const toggleImportantFunction = (item) => {
    const currentSelection = [...selectedImportantFunctions.value]
    const index = currentSelection.indexOf(item.value)
    if (index > -1) {
        currentSelection.splice(index, 1)
    } else {
        currentSelection.push(item.value)
    }
    selectedImportantFunctions.value = currentSelection
}
</script>
