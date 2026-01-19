<template>
    <div class="grid grid-cols-2 gap-4">
        <EditableDataBox v-for="item in personalData" :key="item.id" :id="item.id" :title="item.title"
            @edit="handleEdit">
            <template #content>
                <span class="text-[16px] font-normal">{{ item.firstName }} {{ item.lastName }}</span>
                <span class="text-[16px] font-normal">{{ item.phoneNumber }}</span>
                <span class="text-[16px] font-normal">{{ item.email }}</span>
                <span class="text-[16px] font-normal">{{ item.country }}</span>
            </template>
        </EditableDataBox>
    </div>

    <PageModal :isOpen="isOpen" @close="close" contentClass="max-w-[424px] !py-6">
        <template #header>
            <div class="flex flex-row items-center justify-between gap-2 w-full mb-2">
                <h2 class="text-[24px] font-bold">Zmień dane</h2>
                <UButton variant="ghost" color="primary" size="sm" class="px-2" @click="close">
                    <X class="size-5" />
                </UButton>
            </div>
        </template>
        <template #body>
            <div v-if="selectedItem" class="flex flex-col gap-4">
                <div class="flex flex-row gap-6 mb-3">
                    <UCheckbox :ui="{ label: 'text-[16px] font-normal' }" label="Konto prywatne"
                        :model-value="selectedItem.type === 'private'" />
                    <UCheckbox :ui="{ label: 'text-[16px] font-normal' }" label="Konto firmowe"
                        :model-value="selectedItem.type === 'company'" />
                </div>
                <div class="flex flex-col gap-6">
                    <FloatingInput v-model="selectedItem.firstName" label="Imię" class="w-full" />
                    <FloatingInput v-model="selectedItem.lastName" label="Nazwisko" class="w-full" />
                    <FloatingInput v-model="selectedItem.phoneNumber" label="Numer telefonu" class="w-full"
                        maska="+48 ###-###-###" />
                    <FloatingInput v-model="selectedItem.email" label="Adres e-mail" class="w-full" />
                    <FloatingSelectInput v-model="selectedItem.country" label="Kraj klienta" class="w-full"
                        :items="exampleCountries" />
                    <FloatingSelectInput v-model="selectedItem.language" label="Język klienta" class="w-full"
                        :items="exampleLanguages" />
                </div>
                <div class="flex gap-2 mt-6">
                    <UButton variant="solid" color="blue" class="w-1/2">
                        Zapisz zmiany
                    </UButton>
                    <UButton variant="ghost" color="primary" class="w-1/2" @click="close">Anuluj</UButton>
                </div>
            </div>
        </template>
    </PageModal>
</template>

<script setup>
import { ref } from 'vue'
import EditableDataBox from '@/components/account/my-account/EditableDataBox.vue'
import PageModal from '@/components/layout/PageModal.vue'
import FloatingInput from '@/components/common/FloatingInput.vue'
import { usePersonalDataQuery } from '@/services/account/useAccountQuery'
import { X } from 'lucide-vue-next'

const { data: personalData } = usePersonalDataQuery()

const isOpen = ref(false)
const selectedItem = ref(null)

const exampleCountries = ref([
    {
        label: 'Polska',
        value: 'PL'
    },
    {
        label: 'Niemcy',
        value: 'DE'
    }
])

const exampleLanguages = ref([
    {
        label: 'Polski',
        value: 'PL'
    },
    {
        label: 'Niemiecki',
        value: 'DE'
    }
])

const handleEdit = (itemId) => {
    const item = personalData.value?.find(item => item.id === itemId)
    selectedItem.value = item ? { ...item } : null
    isOpen.value = true
}

const close = () => {
    isOpen.value = false
    selectedItem.value = null
}
</script>