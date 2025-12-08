<template>
    <UPageCard class="rounded-3xl">
        <div>
            <div class="flex flex-col gap-6">
                <div>
                    <h3 class="text-xl font-bold">{{ $t('configurator.step4.title') }}</h3>
                    <span class="text-muted-foreground text-sm">{{ $t('configurator.step4.description') }}</span>
                </div>
                <div class="grid grid-cols-2 gap-3">
                    <UCheckbox v-for="item in importantFunctionsItems" variant="card" class="w-full cursor-pointer"
                        :label="item.label" :description="item.description"
                        :model-value="selectedImportantFunctions.includes(item.value)"
                        @update:model-value="toggleImportantFunction(item)" />
                </div>
                <div class="flex flex-col gap-2">
                    <UAlert variant="subtle" class="py-2 px-4 text-black"
                        :title="$t('configurator.step4.selectImportantFunctionsDescription')" />
                </div>
            </div>
        </div>
        <slot name="footer" />
    </UPageCard>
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