<template>
    <table class="w-full border-separate border-spacing-y-3">
        <thead class="text-left">
            <tr class="text-[14px] text-dark">
                <th class="p-3 font-normal w-auto">Model</th>
                <th class="p-3 font-normal">IMEI</th>
                <th class="p-3 font-normal">EID</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="item in myPhones" :key="item.id" class="ring ring-default rounded-16 text-[14px]">
                <td class="p-3 text-dark">{{ item.model }}</td>
                <td class="p-3 text-dark">{{ item.imei }}</td>
                <td class="p-3 text-dark">{{ item.eid }}</td>
                <td class="text-right">
                    <UButton size="sm" variant="ghost" class="text-dark h-[21px]">
                        <EllipsisVertical class="size-4" />
                    </UButton>
                </td>
            </tr>
        </tbody>
    </table>
</template>

<script setup>
import { useMyPhonesQuery } from '@/services/account/useAccountQuery'
import { EllipsisVertical } from 'lucide-vue-next'

const { data: myPhones } = useMyPhonesQuery()
</script>