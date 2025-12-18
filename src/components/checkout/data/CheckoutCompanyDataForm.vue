<template>
    <div class="space-y-4">
        <div>
            <h3>Dane do faktury VAT</h3>
            <p class="text-sm text-gray-500">Wypełnij NIP, aby pobrać dane firmy.</p>
        </div>
        <div class="flex flex-row items-end gap-2">
            <UFormField :label="$t('checkout.personalData.nip')" class="w-full" required>
                <UInput class="w-full" v-model="companyDataFormData.nip" variant="subtle" placeholder="" size="lg" />
            </UFormField>
            <UButton class="flex-shrink-0 px-3 bg-input-background text-primary" size="lg">
                <span>Pobierz dane firmy</span>
            </UButton>
        </div>

        <div class="space-y-2">
            <UFormField :label="$t('checkout.personalData.companyName')" class="w-full" required>
                <UInput class="w-full" v-model="companyDataFormData.companyName" variant="subtle" placeholder=""
                    size="lg" />
            </UFormField>
        </div>

        <div class="space-y-2">
            <UFormField :label="$t('checkout.personalData.country')" class="w-full" required>
                <UInput class="w-full" v-model="companyDataFormData.country" variant="subtle" placeholder=""
                    size="lg" />
            </UFormField>
        </div>

        <div class="grid grid-cols-3 gap-4">
            <div class="space-y-2">
                <UFormField :label="$t('checkout.personalData.zipCode')" class="w-full" required>
                    <UInput v-maska="'##-###'" class="w-full" v-model="companyDataFormData.zipCode" variant="subtle"
                        placeholder="" size="lg" />
                </UFormField>
            </div>
            <div class="col-span-2 space-y-2">
                <UFormField :label="$t('checkout.personalData.city')" class="w-full" required>
                    <UInput class="w-full" v-model="companyDataFormData.city" variant="subtle" placeholder=""
                        size="lg" />
                </UFormField>
            </div>
        </div>

        <div class="space-y-2">
            <UFormField :label="$t('checkout.personalData.street')" class="w-full" required>
                <UInput class="w-full" v-model="companyDataFormData.street" variant="subtle" placeholder="" size="lg" />
            </UFormField>
        </div>

        <div class="space-y-2">
            <UFormField :label="$t('checkout.personalData.registrationNumber')" class="w-full"
                :help="$t('checkout.personalData.registrationNumberNote')">
                <UInput class="w-full" v-model="companyDataFormData.registrationNumber" variant="subtle" placeholder=""
                    size="lg" />
            </UFormField>
        </div>

        <div class="space-y-4 pt-4 border-t">
            <h3>Dane kontaktowe</h3>
            <div class="grid sm:grid-cols-2 gap-4">
                <div class="space-y-2">
                    <UFormField :label="$t('checkout.personalData.firstName')" class="w-full" required>
                        <UInput class="w-full" v-model="companyDataFormData.firstName" variant="subtle" placeholder=""
                            size="lg" />
                    </UFormField>
                </div>
                <div class="space-y-1">
                    <UFormField :label="$t('checkout.personalData.lastName')" class="w-full" required>
                        <UInput class="w-full" v-model="companyDataFormData.lastName" variant="subtle" placeholder=""
                            size="lg" />
                    </UFormField>
                </div>
            </div>
            <div class="space-y-1">
                <UFormField :label="$t('checkout.personalData.phone')" class="w-full" required>
                    <div class="flex gap-2">
                        <div
                            class="bg-gray-100 dark:bg-gray-800 border rounded-md px-3 py-2 flex items-center text-sm text-gray-500 min-w-[60px] justify-center w-24 h-9">
                            +48
                        </div>
                        <UInput v-maska="'### ### ###'" class="w-full" variant="subtle"
                            v-model="companyDataFormData.phone" placeholder="" size="lg" />
                    </div>
                </UFormField>
                <p class="text-sm text-muted-foreground">{{ $t('checkout.personalData.phoneNote') }}</p>
            </div>
            <div class="space-y-2">
                <UFormField :label="$t('checkout.personalData.email')" class="w-full" required
                    :help="$t('checkout.personalData.emailNote')">
                    <UInput class="w-full" v-model="companyDataFormData.email" variant="subtle" type="email"
                        placeholder="" size="lg" />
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
import { useAppToast } from '@/composables/useAppToast'
import { useI18n } from 'vue-i18n'
import { vMaska } from 'maska/vue'

const i18n = useI18n()
const { showInfoToast } = useAppToast()

const emit = defineEmits(['next'])

const checkoutStore = useCheckoutStore()
const { data } = storeToRefs(checkoutStore)

const companyDataFormData = ref({
    ...data.value.companyData
})

const next = () => {
    const requiredFields = [
        'companyName',
        'nip',
        'country',
        'zipCode',
        'city',
        'street',
        'firstName',
        'lastName',
        'phone',
        'email'
    ]

    const missingFields = requiredFields.filter(field => !companyDataFormData.value[field])

    if (missingFields.length > 0) {
        const translatedMissingFields = missingFields.map(field => i18n.t(`checkout.personalData.${field}`))
        showInfoToast(
            'Wypełnij wszystkie pola',
            'Wymagane pola: ' + translatedMissingFields.join(', ')
        )
        return
    }

    emit('next', companyDataFormData.value)
}
</script>
