<template>
    <div class="flex flex-col gap-4 border rounded-md bg-muted/50 p-4 mt-3">
        <div class="flex flex-row items-center gap-2">
            <MapPin class="size-4" />
            <p class="text-md">{{ $t('checkout.delivery.deliveryAddressTitle') }}</p>
        </div>
        <div class="grid sm:grid-cols-3 gap-4">
            <div class="space-y-1 md:col-span-2">
                <label class="text-sm">{{ $t('checkout.delivery.street') }}<span class="text-red-500">*</span></label>
                <UInput class="w-full" variant="subtle" v-model="formData.street" placeholder="Cicha" size="lg" />
            </div>
            <div class="space-y-1">
                <label class="text-sm">{{ $t('checkout.delivery.streetNumber') }}<span
                        class="text-red-500">*</span></label>
                <UInput class="w-full" variant="subtle" v-model="formData.streetNumber" placeholder="23" size="lg" />
            </div>
        </div>

        <div class="grid sm:grid-cols-3 gap-4">
            <div class="space-y-1">
                <label class="text-sm">{{ $t('checkout.delivery.houseNumber') }}</label>
                <UInput class="w-full" variant="subtle" v-model="formData.houseNumber" placeholder="23" size="lg" />
            </div>
            <div class="space-y-1">
                <label class="text-sm">{{ $t('checkout.delivery.zipCode') }}<span class="text-red-500">*</span></label>
                <UInput class="w-full" v-maska="'##-###'" variant="subtle" v-model="formData.zipCode"
                    placeholder="12-345" size="lg" />
            </div>
            <div class="space-y-1">
                <label class="text-sm">{{ $t('checkout.delivery.city') }}<span class="text-red-500">*</span></label>
                <UInput class="w-full" variant="subtle" v-model="formData.city" placeholder="Warszawa" size="lg" />
            </div>
        </div>
        <UButton class="w-full cursor-pointer" color="primary" @click="next">{{
            $t('checkout.continue') }}</UButton>
    </div>
</template>

<script setup>
import { MapPin } from 'lucide-vue-next'
import { ref } from 'vue'
import { useCheckoutStore } from '@/stores/checkout'
import { storeToRefs } from 'pinia'
import { useAppToast } from '@/composables/useAppToast'
import { useI18n } from 'vue-i18n'
import { vMaska } from 'maska/vue'

const i18n = useI18n()
const { showInfoToast } = useAppToast()
const checkoutStore = useCheckoutStore()
const { data } = storeToRefs(checkoutStore)

const formData = ref(data.value.deliveryMethod.data)

const emit = defineEmits(['next'])

const next = () => {
    const requiredFields = [
        'street',
        'streetNumber',
        'zipCode',
        'city'
    ]

    const missingFields = requiredFields.filter(field => !formData.value[field])

    if (missingFields.length > 0) {
        const translatedMissingFields = missingFields.map(field => i18n.t(`checkout.delivery.${field}`))
        showInfoToast(
            'Wypełnij wszystkie pola',
            'Wymagane pola: ' + translatedMissingFields.join(', ')
        )
        return
    }

    emit('next')
}
</script>