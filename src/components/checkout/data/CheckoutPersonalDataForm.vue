<template>
<div class="space-y-4">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-1">
            <label class="text-sm"><span class="text-red-500">*</span> {{
                $t('checkout.personalData.firstName')
                }}</label>
            <UInput required class="w-full" variant="subtle" v-model="personalDataFormData.firstName"
                placeholder="" size="lg" />
        </div>
        <div class="space-y-1">
            <label class="text-sm"><span class="text-red-500">*</span> {{
                $t('checkout.personalData.lastName')
                }}</label>
            <UInput required class="w-full" variant="subtle" v-model="personalDataFormData.lastName"
                placeholder="" size="lg" />
        </div>
    </div>

    <div class="space-y-1">
        <label class="text-sm"><span class="text-red-500">*</span> {{ $t('checkout.personalData.country')
            }}</label>
        <UInput required class="w-full" variant="subtle" v-model="personalDataFormData.country" size="lg" />
    </div>

    <div class="grid grid-cols-3 gap-4 gap-4">
        <div class="space-y-1 md:col-span-1">
            <label class="text-sm"><span class="text-red-500">*</span> {{
                $t('checkout.personalData.zipCode')
                }}</label>
            <UInput required class="w-full" variant="subtle" v-model="personalDataFormData.zipCode"
                placeholder="" size="lg" />
        </div>
        <div class="col-span-2 space-y-2">
            <label class="text-sm"><span class="text-red-500">*</span> {{ $t('checkout.personalData.city')
                }}</label>
            <UInput required class="w-full" variant="subtle" v-model="personalDataFormData.city"
                placeholder="" size="lg" />
        </div>
    </div>

    <div class="space-y-1">
        <label class="text-sm"><span class="text-red-500">*</span> {{ $t('checkout.personalData.street')
            }}</label>
        <UInput required class="w-full" variant="subtle" v-model="personalDataFormData.street"
            placeholder="" size="lg" />
    </div>

    <div class="space-y-1">
        <label class="text-sm"><span class="text-red-500">*</span> {{ $t('checkout.personalData.phone')
            }}</label>
        <div class="flex gap-2">
            <div
                class="bg-gray-100 dark:bg-gray-800 border rounded-md px-3 py-2 flex items-center text-sm text-gray-500 min-w-[60px] justify-center w-24 h-9">
                +48
            </div>
            <UInput required class="w-full" variant="subtle" v-model="personalDataFormData.phone"
                placeholder="" size="lg" />
        </div>
        <p class="text-sm text-gray-500">{{ $t('checkout.personalData.phoneNote') }}</p>
    </div>

    <div class="space-y-1">
        <label class="text-sm"><span class="text-red-500">*</span> {{ $t('checkout.personalData.email')
            }}</label>
        <UInput required class="w-full" variant="subtle" v-model="personalDataFormData.email" type="email"
            placeholder="" size="lg" />
        <p class="text-sm text-gray-500">{{ $t('checkout.personalData.emailNote') }}</p>
    </div>
</div>

<UButton class="w-full cursor-pointer" color="primary" @click="next">{{ $t('checkout.continue')}}</UButton>
</template>

<script setup>
import { ref } from 'vue'
import { useCheckoutStore } from '@/stores/checkout'
import { storeToRefs } from 'pinia'

const emit = defineEmits(['next'])

const checkoutStore = useCheckoutStore()
const { data } = storeToRefs(checkoutStore)

const personalDataFormData = ref({
    ...data.value.personalData
})

const next = () => {
    emit('next', personalDataFormData.value)
}
</script>
