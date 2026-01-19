<template>
    <PageModal :isOpen="isOpen" @close="close" contentClass="max-w-[1040px] !py-6">
        <template #header>
            <div class="flex flex-row items-center justify-between gap-2 w-full mb-2">
                <h2 class="text-[24px] font-bold">Szczegóły zamówienia {{ orderId }}</h2>
                <div class="flex flex-row items-center gap-2">
                    <UButton variant="outline" color="primary" class="h-[37px]">
                        <span class="text-[14px]">Zgłoś problem</span>
                    </UButton>
                    <UButton variant="ghost" color="primary" size="sm" class="px-2" @click="close">
                        <X class="size-5" />
                    </UButton>
                </div>
            </div>
        </template>
        <template #body>
            <div v-if="order" class="space-y-4">

                <div class="flex flex-row items-center justify-between border-1 border-default rounded-16 p-4">
                    <div class="flex flex-row items-center gap-2">
                        <ShoppingBag class="size-5" />
                        <span class="text-[14px]">{{ order.orderNumber }}</span>
                    </div>
                    <div class="flex flex-row items-center gap-2">
                        <Calendar class="size-5" />
                        <span class="text-[14px]">{{ order.date }}</span>
                    </div>
                    <div class="flex flex-row items-center gap-2">
                        <ShoppingCart class="size-5" />
                        <span class="text-[14px]">{{ order.finalPrice }} zł</span>
                    </div>
                    <div class="flex flex-row items-center gap-2">
                        <UBadge color="success" class="font-normal" size="md">
                            {{ statuses[order.status] }}
                        </UBadge>
                    </div>
                </div>

                <h2 class="text-[20px] font-bold">Zakupione produkty ({{ order.deliveries.length }})</h2>
                <div v-for="(delivery, deliveryIndex) in order.deliveries" :key="delivery.id"
                    class="flex flex-col border-1 border-default rounded-16 gap-4 p-4">
                    <div class="flex flex-row items-center gap-2 w-full">
                        <Truck class="size-5" />
                        <span class="text-[14px]">Przesyłka nr {{ deliveryIndex + 1 }}</span>
                    </div>
                    <div v-for="product in delivery.products" :key="product.id" class="flex flex-col gap-4">
                        <div class="flex flex-row items-center justify-between gap-2 w-full">
                            <div class="flex flex-row items-center gap-2">
                                <span class="text-[14px] font-semibold">{{ product.name }}</span>
                                <UBadge color="success" class="bg-success/20 font-semibold text-success" size="md">
                                    Aktywna
                                </UBadge>
                                <UBadge color="neutral" class="bg-muted/50 font-normal text-primary" size="md">
                                    <CardSim class="size-4" />
                                    Fizyczna
                                </UBadge>
                                <UBadge color="neutral" class="bg-muted/50 font-normal text-primary" size="md">
                                    AT&T
                                </UBadge>
                            </div>
                            <div class="flex flex-row items-center gap-2">
                                <span class="text-[14px] font-semibold">{{ product.quantity }}szt. / {{
                                    product.price.toFixed(2) }}
                                    zł</span>
                            </div>
                        </div>
                        <div class="flex flex-row items-center gap-4 w-full">
                            <div class="flex flex-row items-center gap-2">
                                <span class="text-[14px] font-normal">Pakiet:</span>
                                <UBadge color="neutral" class="bg-muted/50 font-normal text-primary" size="md">
                                    {{ product.name }}
                                </UBadge>
                            </div>
                            <div class="flex flex-row items-center gap-2">
                                <span class="text-[14px] font-normal">Status:</span>
                                <UBadge color="neutral" class="bg-muted/50 font-normal text-primary" size="md">
                                    {{ delivery.status }}
                                </UBadge>
                            </div>
                        </div>
                    </div>
                </div>

                <h2 class="text-[20px] font-bold">Dostawa</h2>
                <div v-for="(delivery, deliveryIndex) in order.deliveries" :key="delivery.id"
                    class="flex flex-col border-1 border-default rounded-16 gap-4 p-4">
                    <div class="flex flex-row items-center gap-2">
                        <Truck class="size-5" />
                        <span class="text-[14px]">Przesyłka nr {{ deliveryIndex + 1 }}</span>
                    </div>
                    <div class="flex flex-row items-center justify-between gap-2">
                        <div class="flex flex-row items-center gap-4">
                            <span class="text-[14px] font-normal">{{ delivery.type }}</span>
                            <div class="flex flex-row items-center gap-2">
                                <Box class="size-5" />
                                <span class="text-[14px] font-normal">{{ delivery.packageNumber }}</span>
                            </div>
                            <UBadge color="success" class="bg-success/20 font-semibold text-success" size="md">
                                {{ delivery.status }}
                            </UBadge>
                        </div>
                        <div class="flex flex-row items-center gap-2">
                            <span class="text-[14px] font-semibold">{{ delivery.price.toFixed(2) }} zł</span>
                        </div>
                    </div>
                </div>

                <h2 class="text-[20px] font-bold">Płatność</h2>
                <div class="flex flex-col border-1 border-default rounded-16 gap-4 p-4">
                    <div class="flex flex-row items-center justify-between gap-2">
                        <div class="flex flex-row items-center gap-2">
                            <span class="text-[14px]">{{ order.payment.method }}</span>
                            <UBadge color="success" class="bg-success/20 font-semibold text-success" size="md">
                                {{ order.payment.status }}
                            </UBadge>
                        </div>
                        <div class="flex flex-row items-center gap-2">
                            <img src="@/assets/images/blik.png" alt="Blik" class="h-8 w-auto" />
                        </div>
                    </div>
                </div>

                <h2 class="text-[20px] font-bold">Dane klienta</h2>
                <div class="grid grid-cols-2 gap-4">
                    <div class="flex flex-col border-1 border-default rounded-16 gap-4 p-4">
                        <h3 class="text-[16px] font-semibold">Dane rozliczeniowe</h3>
                        <div class="flex flex-col gap-2">
                            <span class="text-[14px]">{{ order.clientPaymentData.street }} {{
                                order.clientPaymentData.streetNumber }} <span
                                    v-if="order.clientPaymentData.houseNumber">/ {{ order.clientPaymentData.houseNumber
                                    }}</span></span>
                            <span class="text-[14px]">{{ order.clientPaymentData.city }} {{
                                order.clientPaymentData.zipCode }}</span>
                        </div>
                    </div>
                    <div class="flex flex-col border-1 border-default rounded-16 gap-4 p-4">
                        <h3 class="text-[16px] font-semibold">Dane do wysyłki</h3>
                        <div class="flex flex-col gap-2">
                            <span class="text-[14px]">{{ order.clientDeliveryData.street }} {{
                                order.clientDeliveryData.streetNumber }} <span
                                    v-if="order.clientDeliveryData.houseNumber">/ {{
                                        order.clientDeliveryData.houseNumber
                                    }}</span></span>
                            <span class="text-[14px]">{{ order.clientDeliveryData.city }} {{
                                order.clientDeliveryData.zipCode }}</span>
                        </div>
                    </div>
                </div>

                <h2 class="text-[20px] font-bold">Podsumowanie</h2>
                <div class="flex flex-col border-1 border-default rounded-16 gap-4 p-4">
                    <div class="flex flex-col gap-2">
                        <div class="flex flex-row items-center justify-between gap-2">
                            <span class="text-[14px] font-normal">Razem</span>
                            <span class="text-[14px]">{{ order.finalPrice.toFixed(2) }} zł</span>
                        </div>
                        <div class="flex flex-row items-center justify-between gap-2">
                            <span class="text-[14px] font-normal">Razem</span>
                            <span class="text-[14px]">{{ order.finalPrice.toFixed(2) }} zł</span>
                        </div>
                        <div class="flex flex-row items-center justify-between gap-2">
                            <span class="text-[14px] font-normal">Razem</span>
                            <span class="text-[14px]">{{ order.finalPrice.toFixed(2) }} zł</span>
                        </div>
                        <USeparator />
                        <div class="flex flex-row items-center justify-between gap-2">
                            <span class="text-[14px] font-semibold">Razem</span>
                            <span class="text-[14px] font-semibold">{{ order.finalPrice.toFixed(2) }} zł</span>
                        </div>
                    </div>
                </div>

                <div class="flex justify-center">
                    <UButton variant="outline" color="primary" @click="close">
                        <span class="text-[14px]">Zamknij</span>
                    </UButton>
                </div>
            </div>
            <div v-else class="flex justify-center py-8">
                Loading...
            </div>
        </template>
    </PageModal>
</template>

<script setup>
import { X, ShoppingBag, Calendar, ShoppingCart, Truck, CardSim, Box } from 'lucide-vue-next'

defineProps({
    isOpen: {
        type: Boolean,
        required: true
    },
    order: {
        type: Object,
        default: null
    },
    orderId: {
        type: [String, Number],
        default: null
    }
})

const emit = defineEmits(['close'])

const close = () => {
    emit('close')
}

const statuses = {
    completed: 'Zakończone',
    waiting_for_payment: 'Oczekuje na płatność',
    sent_to_carrier: 'Wysłane'
}
</script>
