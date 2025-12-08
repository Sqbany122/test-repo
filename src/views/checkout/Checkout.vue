<template>
    <UContainer>
        <div class="flex flex-col gap-2 mb-6">
            <h1 class="text-2xl">{{ $t('checkout.title') }}</h1>
            <span class="text-muted-foreground text-md">{{ $t('checkout.description') }}</span>
        </div>
        <div class="flex flex-row justify-center gap-8 flex-wrap mb-8">
            <div class="flex items-center gap-2">
                <Shield class="size-5" />
                <span class="text-sm">{{ $t('checkout.guaranteeRefund') }}</span>
            </div>
            <div class="flex items-center gap-2">
                <Zap class="size-5" />
                <span class="text-sm">{{ $t('checkout.activation24') }}</span>
            </div>
            <div class="flex items-center gap-2">
                <Phone class="size-5" />
                <span class="text-sm">{{ $t('checkout.support') }}</span>
            </div>
        </div>
        <UPageGrid class="grid lg:grid-cols-2 gap-8">
            <div class="lg:col-span-2 space-y-4">
                <CheckoutPersonalDataForm :isStepActive="isStepActive(1)" @next="handleNextStep(1)"
                    @edit="handleEditStep(1)" />
                <CheckoutDeliveryForm :isStepActive="isStepActive(2)" @next="handleNextStep(2)"
                    @previous="handlePreviousStep(2)" @edit="handleEditStep(2)" />
                <CheckoutPaymentForm :isStepActive="isStepActive(3)" @previous="handlePreviousStep(3)"
                    @edit="handleEditStep(3)" />
            </div>
            <div class="lg:col-span-1">
                <CheckoutSummary />
            </div>
        </UPageGrid>
    </UContainer>
</template>

<script setup>
import { Shield, Zap, Phone } from 'lucide-vue-next'
import CheckoutSummary from '@/components/checkout/CheckoutSummary.vue'
import CheckoutPersonalDataForm from '@/components/checkout/CheckoutDataForm.vue'
import CheckoutDeliveryForm from '@/components/checkout/CheckoutDeliveryForm.vue'
import CheckoutPaymentForm from '@/components/checkout/CheckoutPaymentForm.vue'
import { useCheckoutStore } from '@/stores/checkout'
import { storeToRefs } from 'pinia'

const checkoutStore = useCheckoutStore()
const { data } = storeToRefs(checkoutStore)
const { isStepActive, isStepCompleted, getAllSteps } = checkoutStore

const handleNextStep = (stepId) => {
    checkoutStore.completeStep(stepId)
    const nextStep = checkoutStore.getNextIncompleteStep(stepId)
    if (nextStep) {
        checkoutStore.activateStep(nextStep)
    }
}

const handlePreviousStep = (stepId) => {
    if (stepId > 1) {
        checkoutStore.activateStep(stepId - 1)
    }
}

const handleEditStep = (stepId) => {
    checkoutStore.editStep(stepId)
}
</script>