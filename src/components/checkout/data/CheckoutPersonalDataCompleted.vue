<template>
    <UCard class="rounded-xl bg-card flex flex-col gap-6">
        <template #header>
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="size-8 rounded-full flex items-center justify-center bg-green-500 text-white">
                        <CircleCheck class="size-5" />
                    </div>
                    <h3 class="text-md">{{ $t('checkout.personalData.title') }}</h3>
                </div>
                <div class="flex items-center gap-3">
                    <UButton class="cursor-pointer rounded-md" size="md" variant="outline" @click="handleEdit">{{
                        $t('checkout.edit') }}
                    </UButton>
                </div>
            </div>
        </template>
        <div class="space-y-3 px-6 pb-6">
            <div class="space-y-3 text-sm">
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.clientType') }}</span>
                        <span class="text-lg">{{ $t('checkout.personalData.privateClient') }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.firstName') }} {{
                            $t('checkout.personalData.lastName') }}</span>
                        <span class="text-lg">{{ data.personalData.firstName }} {{ data.personalData.lastName
                        }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.address') }}</span>
                        <span class="text-lg">{{ data.personalData.street }}</span>
                        <span class="text-lg">{{ data.personalData.zipCode }} {{ data.personalData.city }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.phone') }}</span>
                        <span class="text-lg">+48 {{ data.personalData.phone }}</span>
                    </div>
                </div>
                <div class="flex flex-row items-start gap-2">
                    <User class="size-4 text-muted-foreground" />
                    <div class="flex flex-col">
                        <span class="text-sm text-muted-foreground">{{ $t('checkout.personalData.email') }}</span>
                        <span class="text-lg">{{ data.personalData.email }}</span>
                    </div>
                </div>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { useCheckoutStore } from '@/stores/checkout'
import { storeToRefs } from 'pinia'
import { CircleCheck, User } from 'lucide-vue-next'
import { computed } from 'vue'

const emit = defineEmits(['edit'])

const checkoutStore = useCheckoutStore()
const { data } = storeToRefs(checkoutStore)

const handleEdit = () => {
    emit('edit')
}
</script>