<template>
    <div>
        <UPageCard class="rounded-[32px]">
            <div>
            <div class="flex flex-col gap-6">
                <!-- TITLE -->
                <div>
                    <h3 class="font-onest text-[20px] font-semibold leading-[130%] text-primary">{{ $t('configurator.step4.title') }}</h3>
                    <span class="font-onest text-[14px] font-normal leading-[150%] text-muted-foreground">{{ $t('configurator.step4.description') }}</span>
                </div>
                <!-- IMPORTANT FUNCTIONS CHECKBOXES -->
                <div class="grid grid-cols-2 gap-3">
                    <UCheckbox v-for="item in importantFunctionsItems" variant="card" class="w-full cursor-pointer"
                        :label="item.label" :description="item.description"
                        :model-value="selectedImportantFunctions.includes(item.value)"
                        @update:model-value="toggleImportantFunction(item)" />
                </div>
                <!-- INFO ALERT -->
                <div class="flex flex-col gap-2">
                    <div class="bg-primary-50 rounded-[20px] py-3 px-4 flex gap-3">
                        <svg class="size-5 text-primary flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                        </svg>
                        <div>
                            <p class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                {{ $t('configurator.step4.selectImportantFunctionsDescription') }}
                            </p>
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
import { useImportantFunctionsQuery } from '@/services/configurator/useImportantFunctionsQuery'
import { computed, ref } from 'vue'
import { useConfiguratorStore } from '@/stores/configurator'
import { storeToRefs } from 'pinia'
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
