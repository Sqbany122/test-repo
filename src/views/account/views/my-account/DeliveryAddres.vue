<template>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <EditableDataBox v-for="item in deliveryAddresses" :key="item.id" :id="item.id" :title="item.addressName"
            @edit="handleEdit">
            <template #content>
                <span class="text-[16px] font-normal">{{ item.firstName }} {{ item.lastName }}</span>
                <span class="text-[16px] font-normal">NIP</span>
                <span class="text-[16px] font-normal">{{ item.street }} {{ item.streetNumber }} / {{ item.houseNumber
                    }}</span>
                <span class="text-[16px] font-normal">{{ item.city }} {{ item.zipCode }}</span>
            </template>
        </EditableDataBox>
    </div>
    <UButton variant="outline" color="primary" @click="openAddModal">
        <span>Dodaj nowy adres wysyłki</span>
    </UButton>

    <PageModal :isOpen="isOpen" @close="close" contentClass="max-w-[600px] !py-6 !overflow-hidden">
        <template #header>
            <div class="flex flex-row items-center justify-between gap-2 w-full mb-2">
                <h2 class="text-[24px] font-bold">{{ isEditing ? 'Edytuj adres do wysyłki' : 'Dodaj nowy adres wysyłki'
                }}</h2>
                <div class="flex flex-row items-center gap-6">
                    <UButton variant="solid" color="red" class="h-[37px]">Usuń adres</UButton>
                    <UButton variant="ghost" color="primary" size="sm" class="px-2" @click="close">
                        <X class="size-5" />
                    </UButton>
                </div>
            </div>
        </template>
        <template #body>
            <div class="flex flex-col gap-6">
                <FloatingInput v-model="newAddress.addressName" label="Nazwa adresu" class="w-full" />
                <FloatingInput v-model="newAddress.firstName" label="Imię" class="w-full" />
                <FloatingInput v-model="newAddress.lastName" label="Nazwisko" class="w-full" />
                <div class="flex flex-row gap-4">
                    <FloatingInput v-model="newAddress.zipCode" label="Kod pocztowy" class="w-1/3" maska="##-###" />
                    <FloatingInput v-model="newAddress.city" label="Miasto" class="w-2/3" />
                </div>
                <FloatingInput v-model="newAddress.street" label="Ulica" class="w-full" />
                <div class="flex flex-row gap-4">
                    <FloatingInput v-model="newAddress.streetNumber" label="Numer ulicy" class="w-full" />
                    <FloatingInput v-model="newAddress.houseNumber" label="Numer mieszkania" class="w-full" />
                </div>
            </div>
            <div class="flex gap-2 mt-6">
                <UButton variant="solid" color="blue" class="w-1/2">
                    {{ isEditing ? 'Zapisz zmiany' : 'Dodaj adres' }}
                </UButton>
                <UButton variant="ghost" color="primary" class="w-1/2" @click="close">Anuluj</UButton>
            </div>
        </template>
    </PageModal>
</template>

<script setup>
import EditableDataBox from '@/components/account/my-account/EditableDataBox.vue'
import { useDeliveryAddressesQuery } from '@/services/account/useAccountQuery'
import PageModal from '@/components/layout/PageModal.vue'
import FloatingInput from '@/components/common/FloatingInput.vue'
import { ref } from 'vue'
import { X } from 'lucide-vue-next'

const { data: deliveryAddresses } = useDeliveryAddressesQuery()

const isOpen = ref(false)
const isEditing = ref(false)

const newAddress = ref({
    addressName: '',
    firstName: '',
    lastName: '',
    street: '',
    city: '',
    zipCode: '',
    streetNumber: '',
    houseNumber: ''
})

const handleEdit = (itemId) => {
    const item = deliveryAddresses.value?.find(item => item.id === itemId)
    if (item) {
        newAddress.value = { ...item }
        isEditing.value = true
        isOpen.value = true
    }
}

const openAddModal = () => {
    isEditing.value = false
    newAddress.value = {
        addressName: '',
        firstName: '',
        lastName: '',
        street: '',
        city: '',
        zipCode: '',
        streetNumber: '',
        houseNumber: ''
    }
    isOpen.value = true
}

const close = () => {
    isOpen.value = false
    isEditing.value = false
    newAddress.value = {
        addressName: '',
        firstName: '',
        lastName: '',
        street: '',
        city: '',
        zipCode: '',
        streetNumber: '',
        houseNumber: ''
    }
}
</script>