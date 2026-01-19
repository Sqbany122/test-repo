<template>
    <DefaultView>
        <template #title>
            <h1>Moje konto</h1>
        </template>
        <template #description>
            Zarządzaj swoim profilem i danymi
        </template>
        <template #body>
            <div class="flex flex-col gap-4 mb-6">
                <UTabs :items="tabs" orientation="horizontal" variant="pill" :ui="{
                    root: 'block items-start',
                    list: 'bg-card gap-2',
                    trigger: 'data-[state=inactive]:bg-card data-[state=inactive]:text-[#1C337F] data-[state=active]:text-[#1C337F] data-[state=active]:bg-[#E8EAF2] rounded-16 w-full'
                }" v-model="activeTab" />
            </div>
            <template v-if="activeTab">
                <component :is="activeTabComponent" />
            </template>
        </template>
    </DefaultView>
</template>

<script setup>
import DefaultView from '../DefaultView.vue'
import { ref, computed } from 'vue'
import PersonalData from './my-account/PersonalData.vue'
import DeliveryAddres from './my-account/DeliveryAddres.vue'
import PaymentData from './my-account/PaymentData.vue'
import MyPhone from './my-account/MyPhone.vue'

const activeTab = ref('personal-data')

const activeTabComponent = computed(() => {
    return tabs.find(tab => tab.value === activeTab.value)?.component
})

const tabs = [
    {
        label: 'Dane klienta',
        value: 'personal-data',
        component: PersonalData,
    },
    {
        label: 'Adresy do wysyłki',
        value: 'address-data',
        component: DeliveryAddres,
    },
    {
        label: 'Dane do rozliczenia',
        value: 'contact-data',
        component: PaymentData,
    },
    {
        label: 'Moje telefony',
        value: 'my-phone',
        component: MyPhone,
    }
]
</script>