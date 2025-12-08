<template>
    <!-- Pending State -->
    <UCard v-if="stepStatus === 'pending'" class="opacity-50">
        <div class="flex items-center justify-between p-6">
            <div class="flex items-center gap-2">
                <div class="size-8 rounded-full flex items-center justify-center bg-gray-200 text-gray-500">
                    <span>3</span>
                </div>
                <div class="flex items-center gap-2">
                    <CreditCard class="size-5 text-muted-foreground" />
                    <h3 class="text-md text-muted-foreground">{{ $t('checkout.payment.title') }}</h3>
                </div>
            </div>
        </div>
    </UCard>

    <!-- Active State -->
    <UCard v-else class="rounded-xl bg-card flex flex-col gap-6">
        <template #header>
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <div v-if="stepStatus === 'completed'"
                        class="size-8 rounded-full flex items-center justify-center bg-green-500 text-white">
                        <CircleCheck class="size-5" />
                    </div>
                    <div v-else
                        class="size-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground">
                        <span>3</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <CreditCard class="size-5" />
                        <h3 class="text-md">{{ $t('checkout.payment.title') }}</h3>
                    </div>
                </div>
            </div>
        </template>
        <div class="space-y-6 px-6 pb-6">
            <div class="space-y-4">
                <URadioGroup color="primary" variant="card" @update:model-value="onSelectedRadioChange"
                    :model-value="selectedRadio" :items="items" :ui="{
                        fieldset: 'flex flex-col gap-3 w-full',
                        item: 'flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all border-primary text-md',
                        label: 'text-sm text-primary',
                    }">
                    <template #label="{ item }">
                        <div class="flex items-center gap-3">
                            <UIcon :name="item.icon" class="size-5" />
                            <div class="flex flex-col">
                                <span class="text-sm">{{ item.label }}</span>
                                <span class="text-md text-muted-foreground">{{ item.paymentDescription }}</span>
                            </div>
                        </div>
                    </template>
                </URadioGroup>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { ref, computed } from 'vue'
import { CreditCard, Smartphone, Building2, Shield, CircleCheck } from 'lucide-vue-next'
import { useCheckoutStore } from '@/stores/checkout'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

const i18n = useI18n()

const checkoutStore = useCheckoutStore()
const { data } = storeToRefs(checkoutStore)

const props = defineProps({
    isStepActive: {
        type: Boolean,
        default: false
    }
})

const stepStatus = computed(() => checkoutStore.steps.payment.status)

const selectedRadio = ref(data.value.paymentMethod)

const onSelectedRadioChange = (value) => {
    selectedRadio.value = value

    checkoutStore.completeStep(3)

    checkoutStore.setData({
        paymentMethod: selectedRadio.value
    })
}

const items = ref([
    {
        label: i18n.t('checkout.payment.card'),
        value: 'card',
        icon: CreditCard,
        paymentDescription: i18n.t('checkout.payment.cardDesc')
    },
    {
        label: i18n.t('checkout.payment.blik'),
        value: 'blik',
        icon: Smartphone,
        paymentDescription: i18n.t('checkout.payment.blikDesc')
    },
    {
        label: i18n.t('checkout.payment.transfer'),
        value: 'bank_transfer',
        icon: Building2,
        paymentDescription: i18n.t('checkout.payment.transferDesc')
    },

    {
        label: i18n.t('checkout.payment.paypal'),
        value: 'paypal',
        icon: Shield,
        paymentDescription: i18n.t('checkout.payment.paypalDesc')
    }
])

</script>