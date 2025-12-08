<template>
    <UCard class="rounded-xl bg-card flex flex-col gap-6">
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
            <div class="space-y-3 text-sm">
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.clientType') }}</span>
                        <span class="text-lg">{{ $t('checkout.personalData.company') }}</span>
                    </div>
                </div>
            </div>
            <USeparator />
            <div class="space-y-3 text-sm">
                <div class="flex flex-row items-start gap-2">
                    <h3 class="text-lg">Dane do faktury VAT</h3>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <Building2 class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.nip') }}</span>
                        <span class="text-lg">{{ data.companyData.nip }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <Building2 class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.company') }}</span>
                        <span class="text-lg">{{ data.companyData.companyName }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <Building2 class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.address') }}</span>
                        <span class="text-lg">{{ data.companyData.street }}</span>
                        <span class="text-lg">{{ data.companyData.zipCode }} {{ data.companyData.city }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <Building2 class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.registrationNumber') }}</span>
                        <span class="text-lg">{{ data.companyData.registrationNumber }}</span>
                    </div>
                </div>
            </div>
            <USeparator />
            <div class="space-y-3 text-sm">
                <div class="flex flex-row items-start gap-2">
                    <h3 class="text-lg">Dane kontaktowe</h3>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.contactPerson') }}</span>
                        <span class="text-lg">{{ data.companyData.firstName }} {{ data.companyData.lastName }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.phone') }}</span>
                        <span class="text-lg">+48 {{ data.companyData.phone }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.email') }}</span>
                        <span class="text-lg">{{ data.companyData.email }}</span>
                    </div>
                </div>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { useCheckoutStore } from '@/stores/checkout'
import { storeToRefs } from 'pinia'
import { CircleCheck, User, Building2 } from 'lucide-vue-next'

const emit = defineEmits(['edit'])

const checkoutStore = useCheckoutStore()
const { data } = storeToRefs(checkoutStore)

const handleEdit = () => {
    emit('edit')
}
</script>