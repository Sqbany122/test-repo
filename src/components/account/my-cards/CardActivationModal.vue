<template>
    <PageModal :isOpen="isOpen" @close="close" contentClass="max-w-[1216px] flex flex-col">
        <template #header>
            <div class="flex justify-between w-full">
                <h1 class="text-2xl font-bold text-[#1C337F]">Aktywacja karty</h1>
                <UButton variant="ghost" color="gray" @click="close">
                    <X class="size-5" />
                </UButton>
            </div>
        </template>

        <template #body>
            <div class="flex gap-6 h-full p-1">
                <!-- Left Sidebar -->
                <div class="w-1/3 ring-1 ring-default rounded-16 p-4">
                    <h2 class="font-bold mb-4 text-[#1C337F] text-[18px]">Karty wymagające aktywacji</h2>
                    <!-- Placeholder as requested -->
                    <div class="space-y-2">
                        <div class="p-3 rounded-xl border border-[#1C337F] shadow-sm ring-1 ring-[#1C337F]">
                            <h3 class="font-medium text-[#1C337F] text-[14px]">Wakacje Hiszpania 2024</h3>
                            <div
                                class="inline-flex items-center px-2 py-1 bg-red-100 text-red-700 text-xs rounded-lg font-medium">
                                Nieaktywna
                            </div>
                        </div>
                        <div v-for="i in 3" :key="i"
                            class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm opacity-50">
                            <div class="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                            <div class="h-3 bg-gray-200 rounded w-1/2"></div>
                        </div>
                    </div>
                </div>

                <!-- Main Content -->
                <div class="w-2/3 ring-1 ring-default rounded-16 p-4 flex flex-col">
                    <div class="flex flex-row items-center justify-between">
                        <h2 class="font-bold text-[#1C337F] text-[18px]">Formularz aktywacyjny</h2>
                        <UButton variant="outline" color="primary" class="h-[37px]">
                            <span>Anuluj aktywację</span>
                        </UButton>
                    </div>
                    <USeparator class="my-4" />

                    <!-- Stepper -->
                    <div class="flex items-center gap-2">

                    </div>

                    <!-- Step Content -->
                    <div class="flex-1">
                        <component :is="currentStep.component" @update:isValid="handleStepValidation">
                            <template #steps>
                                <div class="flex items-center gap-[6px]">
                                    <div v-for="(s, index) in steps" :key="index" class="flex items-center gap-[6px]">
                                        <div class="rounded-[24px] flex items-center justify-center ring-1 ring-[#495B98] border-none"
                                            :class="[
                                                step === index ? 'w-[48px] h-[40px]' : 'w-[41px] h-[33px]',
                                                step > index ? 'bg-[#495B98] !ring-0' :
                                                    step < index ? 'bg-white border border-[#7684B2]' : 'bg-[#1C337F]'
                                            ]">
                                            <span class="font-onest font-normal" :class="[
                                                step > index ? 'text-white text-[14px] leading-[150%]' :
                                                    step < index ? 'text-[#7684B2] text-[14px] leading-[150%]' :
                                                        'text-white text-[16px] font-semibold'
                                            ]">
                                                {{ index + 1 }}
                                            </span>
                                        </div>
                                        <Ellipsis v-if="index < steps.length - 1"
                                            class="size-4 text-muted-foreground" />
                                    </div>
                                </div>
                            </template>
                            <!-- Footer Actions -->
                            <template #footer-left>
                                <UButton v-if="step > 0" variant="outline" color="gray" @click="previousStep">
                                    <ArrowLeft class="size-4 mr-2" />
                                    Wstecz
                                </UButton>
                                <div v-else></div>
                            </template>

                            <template #footer-right>
                                <UButton variant="solid" color="blue" :disabled="!isStepValid" @click="nextStep">
                                    {{ isLastStep ? 'Aktywuj kartę' : 'Następny krok' }}
                                    <ArrowRight class="size-4 ml-2" />
                                </UButton>
                            </template>
                        </component>
                    </div>
                </div>
            </div>
        </template>
    </PageModal>
</template>

<script setup>
import { ref, computed } from 'vue'
import { X, ArrowLeft, ArrowRight, Ellipsis } from 'lucide-vue-next'
import PageModal from '@/components/layout/PageModal.vue'
import ActivationStep1 from './activation/ActivationStep1.vue'
import ActivationStep2 from './activation/ActivationStep2.vue'
import ActivationStep3 from './activation/ActivationStep3.vue'
import ActivationStep4 from './activation/ActivationStep4.vue'

const props = defineProps({
    isOpen: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['update:isOpen', 'close'])

const close = () => {
    emit('update:isOpen', false)
    emit('close')
}

const steps = [
    { component: ActivationStep1, title: 'Weryfikacja' },
    { component: ActivationStep2, title: 'Dane karty' },
    { component: ActivationStep3, title: 'Zakres podróży' },
    { component: ActivationStep4, title: 'Oświadczenia' }
]

const step = ref(0)
const isStepValid = ref(false)

const currentStep = computed(() => steps[step.value])
const isLastStep = computed(() => step.value === steps.length - 1)

const handleStepValidation = (valid) => {
    isStepValid.value = valid
}

const nextStep = () => {
    if (isLastStep.value) {
        // Submit logic here
        close()
        // Reset step
        setTimeout(() => step.value = 0, 300)
    } else {
        step.value++
        isStepValid.value = false // Reset validation for next step, though component should emit immediately
    }
}

const previousStep = () => {
    if (step.value > 0) {
        step.value--
    }
}
</script>
