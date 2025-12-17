<template>
    <div>
        <UPageCard class="rounded-[32px]">
            <div>
            <div class="flex flex-col gap-6">
                <!-- TITLE WITH ICON -->
                <div class="flex items-start gap-3">
                    <div class="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 11L12 14L22 4" stroke="currentColor" class="text-secondary" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16" stroke="currentColor" class="text-secondary" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div>
                        <h3 class="font-onest text-[24px] font-bold leading-[130%] text-[#1C337F]">{{ $t('configurator.step4.title') }}</h3>
                        <span class="font-onest text-[14px] font-normal leading-[150%] text-muted-foreground">{{ $t('configurator.step4.description') }}</span>
                    </div>
                </div>
                <!-- IMPORTANT FUNCTIONS CHECKBOXES -->
                <div class="flex flex-col gap-3">
                    <UCheckbox
                        v-for="item in importantFunctionsItems"
                        :key="item.value"
                        :label="item.label"
                        :model-value="selectedImportantFunctions.includes(item.value)"
                        @update:model-value="toggleImportantFunction(item)"
                        class="w-full"
                    />
                </div>
                <!-- INFO ALERT -->
                <div class="flex flex-col gap-2">
                    <div class="bg-[#F9F5F0] rounded-xl py-[10px] px-3 flex gap-1">
                        <svg class="size-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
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
