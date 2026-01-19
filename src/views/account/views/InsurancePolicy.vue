<template>
    <DefaultView>
        <template #title>
            <h1>Polisy ubezpieczeniowe</h1>
        </template>
        <template #description>
            Zobacz swoje polisy ubezpieczeniowe
        </template>
        <template #actions>
            <UButton variant="solid" color="blue" size="sm">
                <span>Kup nową polisę</span>
            </UButton>
        </template>
        <template #body>
            <table class="w-full border-separate border-spacing-y-3">
                <thead class="text-left">
                    <tr class="text-[14px] text-dark">
                        <th class="p-3 font-normal w-auto">Typ</th>
                        <th class="p-3 font-normal">Imię i nazwisko</th>
                        <th class="p-3 font-normal">Pesel</th>
                        <th class="p-3 font-normal">Okres trwania</th>
                        <th></th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in insurancePolicies" :key="item.id"
                        class="ring ring-default rounded-16 text-[14px]">
                        <td class="p-3 text-dark">{{ types[item.type] }}</td>
                        <td class="p-3 text-dark">{{ item.personName }}</td>
                        <td class="p-3 text-dark">{{ item.pesel }}</td>
                        <td class="p-3 text-dark">{{ item.startDate }} - {{ item.endDate }}</td>
                        <td class="p-3">
                            <UButton size="sm" variant="ghost" class="text-dark h-[21px]">
                                Szczegóły
                            </UButton>
                        </td>
                        <td class="p-3">
                            <EllipsisVertical class="size-4" />
                        </td>
                    </tr>
                </tbody>
            </table>
        </template>
    </DefaultView>
</template>

<script setup>
import DefaultView from '../DefaultView.vue'
import { useInsurancePoliciesQuery } from '@/services/account/useInsurancePoliciesQuery'
import { EllipsisVertical } from 'lucide-vue-next'

const { data: insurancePolicies } = useInsurancePoliciesQuery()

const types = {
    travel_canceled: 'Rezygnacja z podróży',
    annual: 'Ubezpieczenie roczne',
    tourist: 'Ubezpieczenie turystyczne'
}
</script>