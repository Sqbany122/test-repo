import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useConfiguratorStore = defineStore('configurator', () => {
    const configurator = ref({
        step: 0,
        data: {
            phoneModel: null,
            selectedCountries: [],
            selectedWhereUsage: [],
            withoutDate: false,
            selectedDateRange: {
                start: null,
                end: null
            },
            selectedDateDaysCount: 0,
            selectedImportantFunctions: []
        }
    })

    const setStep = (step) => {
        configurator.value.step = step
    }

    const setData = (data) => {
        configurator.value.data = { ...configurator.value.data, ...data }
    }

    // Validation for each step
    const isStep1Valid = computed(() => {
        // Step 1 is optional - phone model is not required
        return configurator.value.data.phoneModel !== null && configurator.value.data.phoneModel !== ''
    })

    const isStep2Valid = computed(() => {
        // Step 2 requires at least one country selected
        return configurator.value.data.selectedCountries.length > 0
    })

    const isStep3Valid = computed(() => {
        // Step 3 is valid if either withoutDate is true OR valid date range is selected
        const { withoutDate, selectedDateRange } = configurator.value.data
        return withoutDate || (selectedDateRange.start !== null && selectedDateRange.end !== null)
    })

    const isStep4Valid = computed(() => {
        // Step 4 is optional - important functions are not required
        return true
    })

    // Check if current step is valid
    const isCurrentStepValid = computed(() => {
        switch (configurator.value.step) {
            case 0:
                return isStep1Valid.value
            case 1:
                return isStep2Valid.value
            case 2:
                return isStep3Valid.value
            case 3:
                return isStep4Valid.value
            default:
                return true
        }
    })

    // Check if can proceed to next step
    const canProceedToNextStep = computed(() => {
        return isCurrentStepValid.value
    })

    // Reset configurator to initial state
    const resetConfigurator = () => {
        configurator.value = {
            step: 0,
            data: {
                phoneModel: null,
                selectedCountries: [],
                selectedWhereUsage: [],
                withoutDate: false,
                selectedDateRange: {
                    start: null,
                    end: null
                },
                selectedDateDaysCount: 0,
                selectedImportantFunctions: []
            }
        }
    }

    return {
        configurator,
        setStep,
        setData,
        isStep1Valid,
        isStep2Valid,
        isStep3Valid,
        isStep4Valid,
        isCurrentStepValid,
        canProceedToNextStep,
        resetConfigurator
    }
})