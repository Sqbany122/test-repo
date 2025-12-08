<template>
    <UContainer class="max-w-screen-md space-y-6">
        <div class="flex justify-between items-center">
            <div>
                <h1 class="text-3xl font-bold">{{ $t('configurator.title') }}</h1>
                <span class="text-muted-foreground text-sm">{{ $t('configurator.description') }}</span>
            </div>
            <div v-show="step < 4" class="flex items-center gap-2">
                <div class="flex items-center gap-2">
                    <div class="size-10 rounded-2xl flex items-center justify-center"
                        :class="step >= 1 ? 'bg-success' : 'bg-primary'">
                        <span class=" text-white text-lg">1</span>
                    </div>
                    <Ellipsis class="size-4 text-muted-foreground" />
                </div>
                <div class="flex items-center gap-2">
                    <div class="size-10 rounded-2xl flex items-center justify-center"
                        :class="step >= 2 ? 'bg-success' : step < 1 ? 'bg-muted' : 'bg-primary'">
                        <span class="text-white text-lg">2</span>
                    </div>
                    <Ellipsis class="size-4 text-muted-foreground" />
                </div>
                <div class="flex items-center gap-2">
                    <div class="size-10 rounded-2xl flex items-center justify-center"
                        :class="step >= 3 ? 'bg-success' : step < 2 ? 'bg-muted' : 'bg-primary'">
                        <span class="text-white text-lg">3</span>
                    </div>
                    <Ellipsis class="size-4 text-muted-foreground" />
                </div>
                <div class="flex items-center gap-2">
                    <div class="size-10 rounded-2xl flex items-center justify-center"
                        :class="step >= 4 ? 'bg-success' : step < 3 ? 'bg-muted' : 'bg-primary'">
                        <span class="text-white text-lg">4</span>
                    </div>
                </div>
            </div>
        </div>
        <div>
            <component :is="currentStep.component">
                <template #footer>
                    <!-- Show navigation footer for steps 0-3, hide on summary (step 4) -->
                    <div v-if="step < 4" class="flex items-center justify-between gap-2">
                        <UButton v-if="step === 0" variant="outline" @click="router.push('/')">
                            {{ $t('configurator.close') }}
                        </UButton>
                        <UButton v-else @click="previousStep" variant="outline">
                            <ArrowLeft class="size-4" />
                            {{ $t('configurator.back') }}
                        </UButton>
                        <div class="flex items-center gap-2">
                            <!-- Show validation message if step is invalid -->
                            <UButton @click="nextStep" :disabled="isNextButtonDisabled">
                                {{ nextButtonText }}
                                <ArrowRight class="size-4 ml-2" />
                            </UButton>
                        </div>
                    </div>
                </template>
            </component>
        </div>
    </UContainer>
</template>

<script setup>
import { Ellipsis, ArrowRight, ArrowLeft } from 'lucide-vue-next'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import ConfiguratorStep1 from '@/components/configurator/ConfiguratorStep1.vue'
import ConfiguratorStep2 from '@/components/configurator/ConfiguratorStep2.vue'
import ConfiguratorStep3 from '@/components/configurator/ConfiguratorStep3.vue'
import ConfiguratorStep4 from '@/components/configurator/ConfiguratorStep4.vue'
import ConfiguratorSummary from '@/components/configurator/ConfiguratorSummary.vue'
import { useConfiguratorStore } from '@/stores/configurator'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

const i18n = useI18n()

const router = useRouter()
const configuratorStore = useConfiguratorStore()
const {
    configurator,
    canProceedToNextStep,
    getCurrentStepValidationMessage
} = storeToRefs(configuratorStore)

const step = computed(() => configurator.value.step)

const steps = [
    { component: ConfiguratorStep1, title: 'Model telefonu' },
    { component: ConfiguratorStep2, title: 'Wybór kraju' },
    { component: ConfiguratorStep3, title: 'Daty podróży' },
    { component: ConfiguratorStep4, title: 'Ważne funkcje' },
    { component: ConfiguratorSummary, title: 'Podsumowanie' }
]

const currentStep = computed(() => steps[step.value])

// Check if next button should be disabled
const isNextButtonDisabled = computed(() => {
    // Allow navigation to summary from step 3 (index 3)
    if (step.value === 4) return true // Already at summary
    return !canProceedToNextStep.value
})

// Button text based on current step
const nextButtonText = computed(() => {
    if (step.value === 3) return i18n.t('configurator.summary')
    if (step.value === 4) return i18n.t('configurator.finish')
    return i18n.t('configurator.next')
})

const nextStep = () => {
    // Validate current step before proceeding
    if (!canProceedToNextStep.value) {
        return
    }

    // Proceed to next step
    if (step.value < steps.length - 1) {
        configuratorStore.setStep(step.value + 1)
        // Scroll to top of the page
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }
}

const previousStep = () => {
    if (step.value > 0) {
        configuratorStore.setStep(step.value - 1)
        // Scroll to top of the page
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }
}
</script>