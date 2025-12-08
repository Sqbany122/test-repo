<template>
<div class="space-y-4">
    <div>
        <h3>Dane do faktury VAT</h3>
        <p class="text-sm text-gray-500">Wypełnij NIP, aby pobrać dane firmy.</p>
    </div>
    <div class="flex flex-row items-end gap-2">
        <UFormField :label="$t('checkout.personalData.nip')" class="w-full">
            <UInput required class="w-full" v-model="companyDataFormData.nip" variant="subtle" placeholder="" size="lg" />
        </UFormField>
        <UButton class="flex-shrink-0 px-3 bg-input-background text-primary" size="lg">
            <span>Pobierz dane firmy</span>
        </UButton>
    </div>

    <div class="space-y-2">
        <UFormField :label="$t('checkout.personalData.companyName')" class="w-full">
            <UInput required class="w-full" v-model="companyDataFormData.companyName" variant="subtle" placeholder="" size="lg" />
        </UFormField>
    </div>
    
    <div class="space-y-2">
        <UFormField :label="$t('checkout.personalData.country')" class="w-full">
            <UInput required class="w-full" v-model="companyDataFormData.country" variant="subtle" placeholder="" size="lg" />
        </UFormField>
    </div>

    <div class="grid grid-cols-3 gap-4">
        <div class="space-y-2">
            <UFormField :label="$t('checkout.personalData.zipCode')" class="w-full">
                <UInput required class="w-full" v-model="companyDataFormData.zipCode" variant="subtle" placeholder="" size="lg" />
            </UFormField>
        </div>
        <div class="col-span-2 space-y-2">
            <UFormField :label="$t('checkout.personalData.city')" class="w-full">
                <UInput required class="w-full" v-model="companyDataFormData.city" variant="subtle" placeholder="" size="lg" />
            </UFormField>
        </div>
    </div>

    <div class="space-y-2">
        <UFormField :label="$t('checkout.personalData.street')" class="w-full">
            <UInput required class="w-full" v-model="companyDataFormData.street" variant="subtle" placeholder="" size="lg" />
        </UFormField>
    </div>

    <div class="space-y-2">
        <UFormField label="Numer rejestracyjny" class="w-full">
            <UInput class="w-full" v-model="companyDataFormData.registrationNumber" variant="subtle" placeholder="" size="lg"
                hint="test"
            />
            <p class="text-sm text-gray-500">Wypełnij, aby dodać nr rejestracyjny do faktury.</p>
        </UFormField>
    </div>

    <div class="space-y-4 pt-4 border-t">
        <h3>Dane kontaktowe</h3>
        <div class="grid sm:grid-cols-2 gap-4">
            <div class="space-y-2">
                <UFormField :label="$t('checkout.personalData.firstName')" class="w-full">
                    <UInput required class="w-full" v-model="companyDataFormData.firstName" variant="subtle" placeholder="" size="lg" />
                </UFormField>
            </div>
            <div class="space-y-1">
                <UFormField :label="$t('checkout.personalData.lastName')" class="w-full">
                    <UInput required class="w-full" v-model="companyDataFormData.lastName" variant="subtle" placeholder="" size="lg" />
                </UFormField>
            </div>
        </div>
        <div class="space-y-2">
            <div class="flex flex-col gap-2">
                <div class="flex flex-row gap-2 items-end">
                    <div class="w-24">
                        <UFormField :label="$t('checkout.personalData.phone')"  class="w-full">
                            <UInput required class="w-full" v-model="companyDataFormData.phoneCode" variant="subtle" size="lg" placeholder="+48" />
                        </UFormField>
                    </div>
                    <UFormField class="w-full">
                        <UInput required class="w-full" v-model="companyDataFormData.phone" variant="subtle" placeholder="" size="lg" />
                    </UFormField>
                </div>
                <p class="text-sm text-gray-500">Ten numer posłuży do kontaktu w sprawie zamówienia.</p>
            </div>
        </div>
        <div class="space-y-2">
            <UFormField :label="$t('checkout.personalData.email')" class="w-full">
                <UInput required class="w-full" v-model="companyDataFormData.email" variant="subtle" type="email" placeholder="" size="lg" />
                <p class="text-sm text-gray-500">Na ten e-mail wyślemy informacje potwierdzenie zamówienia i fakturę.</p>
            </UFormField>
        </div>
    </div>
</div>

<UButton class="w-full cursor-pointer" color="primary" @click="next">{{ $t('checkout.continue') }}</UButton>
</template>

<script setup>
import { ref } from 'vue'
import { useCheckoutStore } from '@/stores/checkout'
import { storeToRefs } from 'pinia'

const emit = defineEmits(['next'])

const checkoutStore = useCheckoutStore()
const { data } = storeToRefs(checkoutStore)

const companyDataFormData = ref({
    ...data.value.companyData
})

const next = () => {
    emit('next', companyDataFormData.value)
}
</script>
