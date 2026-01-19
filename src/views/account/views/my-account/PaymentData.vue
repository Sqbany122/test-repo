<template>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <EditableDataBox v-for="item in paymentData" :key="item.id" :id="item.id" :title="item.addressName"
            @edit="handleEdit">
            <template #content>
                <span class="text-[16px] font-normal">{{ item.firstName }} {{ item.lastName }}</span>
                <span class="text-[16px] font-normal">NIP</span>
                <span class="text-[16px] font-normal">{{ item.street }} {{ item.streetNumber }} <span
                        v-if="item.houseNumber">/ {{ item.houseNumber }}</span></span>
                <span class="text-[16px] font-normal">{{ item.city }} {{ item.zipCode }}</span>
            </template>
        </EditableDataBox>
    </div>
    <UButton variant="outline" color="primary" @click="openAddModal">
        <span>Dodaj nowe dane płatności</span>
    </UButton>

    <PageModal :isOpen="isOpen" @close="close" contentClass="max-w-[600px] !py-6 !overflow-hidden">
        <template #header>
            <div class="flex flex-row items-center justify-between gap-2 w-full mb-2">
                <h2 class="text-[24px] font-bold">{{ isEditing ? 'Edytuj dane' : 'Dodaj nowe dane' }}</h2>
                <UButton variant="ghost" color="primary" size="sm" class="px-2" @click="close">
                    <X class="size-5" />
                </UButton>
            </div>
        </template>
        <template #body>
            <div class="flex flex-col gap-6">
                <FloatingInput v-model="newData.addressName" label="Nazwa" class="w-full" />
                <FloatingInput v-model="newData.firstName" label="Imię" class="w-full" />
                <FloatingInput v-model="newData.lastName" label="Nazwisko" class="w-full" />
                <FloatingInput v-model="newData.nip" label="NIP" class="w-full" />
                <div class="flex flex-row gap-4">
                    <FloatingInput v-model="newData.zipCode" label="Kod pocztowy" class="w-1/3" maska="##-###" />
                    <FloatingInput v-model="newData.city" label="Miasto" class="w-2/3" />
                </div>
                <FloatingInput v-model="newData.street" label="Ulica" class="w-full" />
                <div class="flex flex-row gap-4">
                    <FloatingInput v-model="newData.streetNumber" label="Numer ulicy" class="w-full" />
                    <FloatingInput v-model="newData.houseNumber" label="Numer mieszkania" class="w-full" />
                </div>
            </div>
            <div class="flex gap-2 mt-6">
                <UButton variant="solid" color="blue" class="w-1/2">
                    {{ isEditing ? 'Zapisz zmiany' : 'Dodaj dane' }}
                </UButton>
                <UButton variant="ghost" color="primary" class="w-1/2" @click="close">Anuluj</UButton>
            </div>
        </template>
    </PageModal>
</template>

<script setup>
import EditableDataBox from '@/components/account/my-account/EditableDataBox.vue'
import { usePaymentDataQuery } from '@/services/account/useAccountQuery'
import PageModal from '@/components/layout/PageModal.vue'
import FloatingInput from '@/components/common/FloatingInput.vue'
import { ref } from 'vue'
import { X } from 'lucide-vue-next'

const { data: paymentData } = usePaymentDataQuery()

const isOpen = ref(false)
const isEditing = ref(false)

const newData = ref({
    title: '',
    firstName: '',
    lastName: '',
    nip: '',
    street: '',
    city: '',
    zipCode: '',
    streetNumber: '',
    houseNumber: ''
})

const handleEdit = (itemId) => {
    const item = paymentData.value?.find(item => item.id === itemId)
    if (item) {
        newData.value = { ...item }
        isEditing.value = true
        isOpen.value = true
    }
}

const openAddModal = () => {
    isEditing.value = false
    newData.value = {
        title: '',
        firstName: '',
        lastName: '',
        nip: '',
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
    newData.value = {
        title: '',
        firstName: '',
        lastName: '',
        nip: '',
        street: '',
        city: '',
        zipCode: '',
        streetNumber: '',
        houseNumber: ''
    }
}
</script>
