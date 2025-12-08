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
    <UCard v-else-if="stepStatus === 'completed'" class="rounded-xl bg-card flex flex-col gap-6">
        <template #header>
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="size-8 rounded-full flex items-center justify-center bg-green-500 text-white">
                        <CircleCheck class="size-5" />
                    </div>
                    <h3 class="text-md">{{ $t('checkout.personalData.title') }}</h3>
                </div>
                <div class="flex items-center gap-3">
                    <UButton class="cursor-pointer rounded-md" size="md" variant="outline" @click="handleEdit">{{
                        $t('checkout.edit') }}
                    </UButton>
                </div>
            </div>
        </template>
        <div class="space-y-3 px-6 pb-6">
            <div v-if="clientType === 'private'" class="space-y-3 text-sm">
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.clientType') }}</span>
                        <span class="text-lg">{{ $t('checkout.personalData.privateClient') }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.firstName') }} {{
                            $t('checkout.personalData.lastName') }}</span>
                        <span class="text-lg">{{ data.personalData.firstName }} {{ data.personalData.lastName
                        }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.address') }}</span>
                        <span class="text-lg">{{ data.personalData.street }}</span>
                        <span class="text-lg">{{ data.personalData.zipCode }} {{ data.personalData.city }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.phone') }}</span>
                        <span class="text-lg">{{ data.personalData.phone }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.email') }}</span>
                        <span class="text-lg">{{ data.personalData.email }}</span>
                    </div>
                </div>
            </div>
            <div v-else class="space-y-2 text-sm">
                <p><strong>{{ $t('checkout.personalData.clientType') }}:</strong> {{ $t('checkout.personalData.company')
                    }}</p>
                <p><strong>{{ $t('checkout.personalData.companyName') }}:</strong> {{ data.companyData.companyName }}
                </p>
                <p><strong>{{ $t('checkout.personalData.nip') }}:</strong> {{ data.companyData.nip }}</p>
                <p><strong>{{ $t('checkout.personalData.email') }}:</strong> {{ data.companyData.email }}</p>
                <p><strong>{{ $t('checkout.personalData.phone') }}:</strong> {{ data.companyData.phone }}</p>
            </div>
        </div>
    </UCard>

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

const { data } = storeToRefs(checkoutStore)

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
