<template>
    <!-- Pending State -->
    <UCard v-if="stepStatus === 'pending'" class="opacity-50">
        <div class="flex items-center justify-between p-6">
            <div class="flex items-center gap-2">
                <div class="size-8 rounded-full flex items-center justify-center bg-gray-200 text-gray-500">
                    <span>1</span>
                </div>
                <h3 class="text-md text-muted-foreground">{{ $t('checkout.personalData.title') }}</h3>
            </div>
        </div>
    </UCard>

    <!-- Completed State -->
    <CheckoutPersonalDataCompleted v-else-if="stepStatus === 'completed' && clientType === 'private'" @edit="handleEdit" />
    <CheckoutCompanyDataCompleted v-else-if="stepStatus === 'completed' && clientType === 'company'" @edit="handleEdit" />

    <!-- Active State -->
    <UCard v-else class="rounded-xl bg-card flex flex-col gap-6">
        <template #header>
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <div
                        class="size-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground">
                        <span>1</span>
                    </div>
                    <h3 class="text-md">{{ $t('checkout.personalData.title') }}</h3>
                </div>
            </div>
        </template>
        <div class="space-y-6 px-6 pb-6">
            <URadioGroup orientation="horizontal" indicator="start" variant="card"
                :items="items" :ui="{
                    fieldset: 'grid grid-cols-2 gap-4 w-full',
                    item: 'flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all border-primary bg-primary/5 text-md'
                }" @update:model-value="onSelectedRadioChange" :model-value="clientType" />

            <CheckoutPersonalDataForm v-if="selectedRadio === 'private'" @next="savePersonalData" />
            <CheckoutCompanyDataForm v-else @next="saveCompanyData" />
        
        </div>
    </UCard>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCheckoutStore } from '@/stores/checkout'
import { storeToRefs } from 'pinia'
import { CircleCheck, User } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import CheckoutPersonalDataForm from '@/components/checkout/data/CheckoutPersonalDataForm.vue'
import CheckoutCompanyDataForm from '@/components/checkout/data/CheckoutCompanyDataForm.vue'

const i18n = useI18n()

const emit = defineEmits(['next', 'previous', 'edit'])

const props = defineProps({
    isStepActive: {
        type: Boolean,
        default: false
    }
})

const checkoutStore = useCheckoutStore()
const stepStatus = computed(() => checkoutStore.steps.personalData.status)

const clientType = computed(() => checkoutStore.data.clientType)

const items = ref([
    {
        label: i18n.t('checkout.personalData.privateClient'),
        value: 'private'
    },
    {
        label: i18n.t('checkout.personalData.company'),
        value: 'company'
    }
])

const selectedRadio = ref(clientType.value || 'private')

const onSelectedRadioChange = (value) => {
    selectedRadio.value = value
    checkoutStore.setData({
        clientType: value
    })
}

const savePersonalData = (formData) => {
    checkoutStore.setData({
        personalData: formData
    })
    emit('next')
}

const saveCompanyData = (formData) => {
    checkoutStore.setData({
        companyData: formData
    })
    emit('next')
}

const handleEdit = () => {
    emit('edit')
}
</script>
