<template>
    <!-- Pending State -->
    <UCard v-if="stepStatus === 'pending'" class="opacity-50">
        <div class="flex items-center justify-between p-6">
            <div class="flex items-center gap-2">
                <div class="size-8 rounded-full flex items-center justify-center bg-gray-200 text-gray-500">
                    <span>2</span>
                </div>
                <div class="flex items-center gap-2">
                    <Truck class="size-5 text-muted-foreground" />
                    <h3 class="text-md text-muted-foreground">{{ $t('checkout.delivery.title') }}</h3>
                </div>
            </div>
        </div>
    </UCard>

    <!-- Completed State -->
    <UCard v-else-if="stepStatus === 'completed'" class="rounded-xl bg-card flex flex-col gap-6">
        <template #header>
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="size-8 rounded-full flex items-center justify-center bg-green-500 text-white">
                        <CircleCheck class="size-5" />
                    </div>
                    <div class="flex flex-col items-start">
                        <div class="flex flex-row items-center gap-2">
                            <Truck class="size-5" />
                            <h3 class="text-md">{{ $t('checkout.delivery.title') }}</h3>
                        </div>
                        <span class="text-sm text-muted-foreground">{{ getDeliveryLabel(selectedRadio) }}</span>
                    </div>
                </div>
            </div>
        </template>
        <div class="space-y-4 px-6 pb-6">
            <div class="flex flex-row justify-between items-center bg-muted/70 rounded-md p-4">
                <div class="flex flex-col gap-4">
                    <div class="flex flex-row items-center gap-4">
                        <CircleCheck class="size-5" />
                        <div class="flex flex-col items-start">
                            <span class="text-lg">{{ getDeliveryLabel(selectedRadio) }}</span>
                            <span class="text-sm text-muted-foreground">{{ $t('checkout.delivery.deliveryDescription')
                            }}</span>
                        </div>
                    </div>
                    <div v-if="selectedRadio === 'dpd'" class="flex flex-row items-center gap-2 ml-9">
                        <MapPin class="size-4 text-muted-foreground" />
                        <div class="flex flex-col items-start">
                            <span class="text-sm">{{ formData.street }} {{ formData.streetNumber }}</span>
                            <span class="text-sm">{{ formData.zipCode }} {{ formData.city
                            }}</span>
                        </div>
                    </div>
                </div>
                <UButton class="cursor-pointer rounded-md bg-card text-primary" size="md" @click="handleEdit">
                    {{ $t('checkout.edit') }}
                </UButton>

            </div>
        </div>
    </UCard>

    <!-- Active State -->
    <UCard v-else class="rounded-xl bg-card flex flex-col gap-6">
        <template #header>
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <div
                        class="size-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground">
                        <span>2</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <Truck class="size-5" />
                        <h3 class="text-md">{{ $t('checkout.delivery.title') }}</h3>
                    </div>
                </div>
            </div>
        </template>
        <div class="space-y-6 px-6 pb-6">
            <div class="space-y-4">
                <div class="flex flex-col gap-3 w-full">
                    <RadioItem v-for="item in items" :key="item.value" @update:model-value="onSelectedRadioChange"
                        :model-value="selectedRadio" :value="item.value" :label="item.label"
                        :description="item.deliveryDescription" :price="item.price" :icon="item.icon"
                        :deliveryTime="item.deliveryTimeDescription">
                        <template #default>
                            <!-- DPD additional content -->
                            <div v-if="item.value === 'dpd' && selectedRadio === 'dpd'"
                                class="flex flex-col gap-4 border rounded-md bg-muted/50 p-4 mt-3">
                                <div class="flex flex-row items-center gap-2">
                                    <MapPin class="size-4" />
                                    <p class="text-md">{{ $t('checkout.delivery.deliveryAddressTitle') }}</p>
                                </div>
                                <div class="grid sm:grid-cols-3 gap-4">
                                    <div class="space-y-1 md:col-span-2">
                                        <label class="text-sm">{{ $t('checkout.delivery.street') }}<span
                                                class="text-red-500">*</span></label>
                                        <UInput class="w-full" variant="subtle" v-model="formData.street"
                                            placeholder="Cicha" size="lg" />
                                    </div>
                                    <div class="space-y-1">
                                        <label class="text-sm">{{ $t('checkout.delivery.streetNumber') }}<span
                                                class="text-red-500">*</span></label>
                                        <UInput class="w-full" variant="subtle" v-model="formData.streetNumber"
                                            placeholder="23" size="lg" />
                                    </div>
                                </div>

                                <div class="grid sm:grid-cols-3 gap-4">
                                    <div class="space-y-1">
                                        <label class="text-sm">{{ $t('checkout.delivery.houseNumber') }}</label>
                                        <UInput class="w-full" variant="subtle" v-model="formData.houseNumber"
                                            placeholder="23" size="lg" />
                                    </div>
                                    <div class="space-y-1">
                                        <label class="text-sm">{{ $t('checkout.delivery.zipCode') }}<span
                                                class="text-red-500">*</span></label>
                                        <UInput class="w-full" variant="subtle" v-model="formData.zipCode"
                                            placeholder="12-345" size="lg" />
                                    </div>
                                    <div class="space-y-1">
                                        <label class="text-sm">{{ $t('checkout.delivery.city') }}<span
                                                class="text-red-500">*</span></label>
                                        <UInput class="w-full" variant="subtle" v-model="formData.city"
                                            placeholder="Warszawa" size="lg" />
                                    </div>
                                </div>
                                <UButton class="w-full cursor-pointer" color="primary" @click="next">{{
                                    $t('checkout.continue') }}</UButton>
                            </div>

                            <!-- InPost additional content -->
                            <div v-if="item.value === 'inpost' && selectedRadio === 'inpost'"
                                class="flex flex-col gap-4 border rounded-md bg-muted/50 p-4 mt-3">
                                <div class="flex flex-row items-center gap-2">
                                    <Box class="size-4" />
                                    <p class="text-md">{{ $t('checkout.delivery.selectLocker') }}</p>
                                </div>
                                <p class="text-sm">{{ $t('checkout.delivery.enterAddressOrZipCodeTitle') }} <span
                                        class="text-red-500">*</span></p>
                                <UInput size="lg" class="w-full rounded-md"
                                    placeholder="np. Warszawa, ul. Marszałkowska 1" variant="subtle">
                                    <template #leading>
                                        <Search class="size-4 text-muted-foreground" />
                                    </template>
                                </UInput>
                                <p class="text-xs text-muted-foreground">{{
                                    $t('checkout.delivery.enterAddressToSeeLockerLocations')
                                }}
                                </p>
                                <div
                                    class="flex items-center justify-center w-full border border-dashed rounded-md p-1 overflow-y-auto">
                                    TODO: INPOST MAP
                                </div>
                                <div
                                    class="flex items-center justify-center w-full border border-dashed rounded-md p-1 overflow-y-auto">
                                    TODO: INPOST LIST OF LOCATIONS
                                </div>
                                <UButton class="w-full cursor-pointer" color="primary" @click="next">{{
                                    $t('checkout.continue') }}</UButton>
                            </div>
                        </template>
                    </RadioItem>
                </div>
            </div>
            <UButton v-if="selectedRadio === 'electronic'" class="w-full cursor-pointer" color="primary" @click="next">
                {{ $t('checkout.continue') }}
            </UButton>
        </div>
    </UCard>
</template>

<script setup>
import RadioItem from '@/components/layout/RadioItem.vue'
import { Truck, MapPin, Smartphone, Box, Search, CircleCheck } from 'lucide-vue-next'
import { ref, computed } from 'vue'
import { useCheckoutStore } from '@/stores/checkout'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '@/stores/cart'

const i18n = useI18n()

//TESTING DATA
const deliveryPrices = ref({
    dpd: 15,
    inpost: 12,
    electronic: 0
})

const checkoutStore = useCheckoutStore()
const cartStore = useCartStore()
const { data } = storeToRefs(checkoutStore)

const props = defineProps({
    isStepActive: {
        type: Boolean,
        default: false
    }
})

const stepStatus = computed(() => checkoutStore.steps.delivery.status)
const formData = ref(data.value.deliveryMethod.data)
const selectedRadio = ref(data.value.deliveryMethod.type)

const onSelectedRadioChange = (value) => {
    selectedRadio.value = value

    checkoutStore.setData({
        deliveryMethod: {
            type: selectedRadio.value,
            price: deliveryPrices.value[selectedRadio.value],
            data: selectedRadio.value === 'dpd' ? formData.value : 1
        }
    })

    cartStore.setCartShippingCost(Number(deliveryPrices.value[selectedRadio.value]))
}

const emit = defineEmits(['next', 'previous', 'edit'])

const items = ref([
    {
        label: i18n.t('checkout.delivery.electronic'),
        value: 'electronic',
        price: 'Gratis',
        icon: Smartphone,
        deliveryTimeDescription: i18n.t('checkout.delivery.electronicTime'),
        deliveryDescription: i18n.t('checkout.delivery.electronicDesc'),
    },
    {
        label: i18n.t('checkout.delivery.dpd'),
        value: 'dpd',
        price: '15 zł',
        icon: Truck,
        deliveryTimeDescription: i18n.t('checkout.delivery.dpdTime'),
        deliveryDescription: i18n.t('checkout.delivery.dpdDesc'),
    },
    {
        label: i18n.t('checkout.delivery.inpost'),
        value: 'inpost',
        price: '12 zł',
        icon: Box,
        deliveryTimeDescription: i18n.t('checkout.delivery.inpostTime'),
        deliveryDescription: i18n.t('checkout.delivery.inpostDesc'),
    }
])

const next = () => {
    emit('next')
}

const getDeliveryLabel = (value) => {
    const item = items.value.find(i => i.value === value)
    return item?.label || ''
}

const handleEdit = () => {
    emit('edit')
}
</script>