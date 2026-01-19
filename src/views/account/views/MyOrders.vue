<template>
    <DefaultView>
        <template #title>
            <h1>Moje zamówienia</h1>
        </template>
        <template #description>
            Przeglądaj historię swoich zamówień
        </template>
        <template #body>
            <table class="w-full border-separate border-spacing-y-3">
                <thead class="text-left">
                    <tr class="text-[14px] text-dark">
                        <th class="p-3 font-normal w-auto">id zamówienia</th>
                        <th class="p-3 font-normal">Data zamówienia</th>
                        <th class="p-3 font-normal">Status</th>
                        <th class="p-3 font-normal">Kwota</th>
                        <th></th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="order in orders" :key="order.id" class="ring ring-default rounded-16 text-[14px]">
                        <td class="p-3 text-dark">{{ order.orderNumber }}</td>
                        <td class="p-3 text-dark">{{ order.date }}</td>
                        <td class="p-3 text-dark">
                            <UBadge color="success" class="font-normal" size="md">
                                {{ statuses[order.status] }}
                            </UBadge>
                        </td>
                        <td class="p-3 text-dark">{{ order.finalPrice }} zł</td>
                        <td class="p-3">
                            <UButton size="sm" variant="ghost" class="text-dark h-[21px]"
                                @click="handleDetails(order.id)">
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
    <MyOrderMoreModal :isOpen="isOpen" :order="order" :orderId="orderId" @close="close" />
</template>

<script setup>
import DefaultView from '../DefaultView.vue'
import MyOrderMoreModal from '@/components/account/my-orders/MyOrderMoreModal.vue'
import { useMyOrdersQuery } from '@/services/order/useMyOrdersQuery'
import { useOrderQuery } from '@/services/account/useOrderQuery'
import { EllipsisVertical } from 'lucide-vue-next'
import { ref } from 'vue'

const isOpen = ref(false)
const orderId = ref(null)

const { data: orders } = useMyOrdersQuery()
const { data: order } = useOrderQuery(orderId)

const statuses = {
    completed: 'Zakończone',
    waiting_for_payment: 'Oczekuje na płatność',
    sent_to_carrier: 'Wysłane'
}

const handleDetails = (id) => {
    isOpen.value = true
    orderId.value = id
}

const close = () => {
    isOpen.value = false
}
</script>
