<template>
    <div class="min-h-screen py-8">
        <UContainer class="max-w-screen-md space-y-6">
            <!-- HEADER -->
            <div class="flex justify-between items-center">
                <div>
                    <h1 class="font-onest text-[30px] font-bold leading-[125%] text-primary">Konfigurator karty SIM</h1>
                    <span class="font-onest text-[14px] font-normal leading-[150%] text-black">Idealna karta
                        SIM w 4 prostych krokach</span>
                </div>

                <!-- STEP INDICATORS -->
                <div v-show="step < 4" class="flex items-center gap-[6px]">
                    <div class="flex items-center gap-[6px]">
                        <div class="rounded-[24px] flex items-center justify-center ring-1 ring-[#495B98] border-none"
                            :class="[step < 1 ? 'w-[48px] h-[40px]' : 'w-[41px] h-[33px]', step >= 1 ? 'bg-[#495B98] !ring-0' : 'bg-[#1C337F]']">
                            <span class="font-onest font-normal"
                                :class="step >= 1 ? 'text-white text-[14px] leading-[150%]' : 'text-white text-[16px] font-semibold'">1</span>
                        </div>
                        <Ellipsis class="size-4 text-muted-foreground" />
                    </div>
                    <div class="flex items-center gap-[6px]">
                        <div class="rounded-[24px] flex items-center justify-center ring-1 ring-[#495B98] border-none"
                            :class="[step === 1 ? 'w-[48px] h-[40px]' : 'w-[41px] h-[33px]', step >= 2 ? 'bg-[#495B98] !ring-0' : step < 1 ? 'bg-white border border-[#7684B2]' : 'bg-[#1C337F]']">
                            <span class="font-onest font-normal"
                                :class="step >= 2 ? 'text-white text-[14px] leading-[150%]' : step < 1 ? 'text-[#7684B2] text-[14px] leading-[150%]' : 'text-white text-[16px] font-semibold'">2</span>
                        </div>
                        <Ellipsis class="size-4 text-muted-foreground" />
                    </div>
                    <div class="flex items-center gap-[6px]">
                        <div class="rounded-[24px] flex items-center justify-center ring-1 ring-[#495B98] border-none"
                            :class="[step === 2 ? 'w-[48px] h-[40px]' : 'w-[41px] h-[33px]', step >= 3 ? 'bg-[#495B98] !ring-0' : step < 2 ? 'bg-white border border-[#7684B2]' : 'bg-[#1C337F]']">
                            <span class="font-onest font-normal"
                                :class="step >= 3 ? 'text-white text-[14px] leading-[150%]' : step < 2 ? 'text-[#7684B2] text-[14px] leading-[150%]' : 'text-white text-[16px] font-semibold'">3</span>
                        </div>
                        <Ellipsis class="size-4 text-muted-foreground" />
                    </div>
                    <div class="flex items-center gap-[6px]">
                        <div class="rounded-[24px] flex items-center justify-center ring-1 ring-[#495B98] border-none"
                            :class="[step === 3 ? 'w-[48px] h-[40px]' : 'w-[41px] h-[33px]', step >= 4 ? 'bg-[#495B98] !ring-0' : step < 3 ? 'bg-white border border-[#7684B2]' : 'bg-[#1C337F]']">
                            <span class="font-onest font-normal"
                                :class="step >= 4 ? 'text-white text-[14px] leading-[150%]' : step < 3 ? 'text-[#7684B2] text-[14px] leading-[150%]' : 'text-white text-[16px] font-semibold'">4</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- STEP CONTENT -->
            <div>
                <component :is="currentStep.component">
                    <!-- LEFT FOOTER SLOT - BACK / CLOSE BUTTON -->
                    <template #footer-left>
                        <div v-if="step < 4">
                            <UButton v-if="step === 0" size="lg" variant="ghost" color="primary"
                                @click="router.push('/')">
                                {{ $t('configurator.close') }}
                            </UButton>
                            <UButton v-else size="lg" variant="outline" color="primary" @click="previousStep">
                                <ArrowLeft class="size-4" />
                                {{ $t('configurator.back') }}
                            </UButton>
                        </div>
                    </template>

                    <!-- RIGHT FOOTER SLOT - NEXT BUTTON -->
                    <template #footer-right>
                        <div v-if="step < 4">
                            <UButton size="lg" variant="solid" color="blue" :disabled="isNextButtonDisabled"
                                @click="nextStep">
                                {{ nextButtonText }}
                                <ArrowRight class="size-4" />
                            </UButton>
                        </div>
                    </template>
                </component>
            </div>
        </UContainer>
    </div>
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
