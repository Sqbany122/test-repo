<template>
    <div class="flex flex-col gap-4 border rounded-md bg-muted/50 p-4 mt-3">
        <div class="flex flex-row items-center gap-2">
            <Box class="size-4" />
            <p class="text-md">{{ $t('checkout.delivery.selectLocker') }}</p>
        </div>
        <p class="text-sm">{{ $t('checkout.delivery.enterAddressOrZipCodeTitle') }} <span class="text-red-500">*</span>
        </p>
        <UInput size="lg" class="w-full rounded-md" placeholder="np. Warszawa, ul. Marszałkowska 1" variant="subtle">
            <template #leading>
                <Search class="size-4 text-muted-foreground" />
            </template>
        </UInput>
        <p class="text-xs text-muted-foreground">{{
            $t('checkout.delivery.enterAddressToSeeLockerLocations')
            }}
        </p>
        <div class="flex items-center justify-center w-full border border-dashed rounded-md p-1 overflow-y-auto">
            TODO: INPOST MAP
        </div>
        <div class="flex items-center justify-center w-full border border-dashed rounded-md p-1 overflow-y-auto">
            TODO: INPOST LIST OF LOCATIONS
        </div>
        <UButton class="w-full cursor-pointer" color="primary" @click="next">{{
            $t('checkout.continue') }}</UButton>
    </div>
</template>

<script setup>
import { Box, Search } from 'lucide-vue-next'

const emit = defineEmits(['next'])

const next = () => {
    emit('next')
}
</script>