<template>
    <UPageCard class="rounded-3xl">
        <div class="flex flex-col gap-6">
            <div>
                <h3 class="text-xl font-bold">{{ $t('configurator.step1.title') }}</h3>
                <span class="text-muted-foreground text-sm">{{ $t('configurator.step1.description') }}</span>
            </div>
            <div class="flex flex-col gap-2">
                <div class="flex flex-row items-end gap-2">
                    <UFormField :label="$t('configurator.step1.phoneModel')" class="w-full">
                        <UInput size="lg" class="w-full h-full"
                            :placeholder="$t('configurator.step1.phoneModelPlaceholder')" v-model="phoneModel"
                            @update:model-value="setPhoneModel" />
                    </UFormField>
                    <UButton size="lg" class="gap-4 px-2 py-0" :disabled="!phoneModel" @click="checkCompatibility">
                        <Search class="size-4" />
                        {{ $t('configurator.step1.check') }}
                    </UButton>
                </div>
            </div>
            <USeparator />
            <div v-if="!isMobile" class="flex flex-row gap-2 items-center justify-between">
                <div>
                    <div class="flex flex-row gap-2 items-center">
                        <Search class="size-5" />
                        <h3 class="text-md">{{ $t('configurator.step1.scan') }}</h3>
                    </div>
                    <span class="text-muted-foreground text-sm">{{ $t('configurator.step1.scanDescription') }}</span>
                    <p class="text-muted-foreground text-sm">{{ $t('configurator.step1.scanStep1') }}</p>
                    <p class="text-muted-foreground text-sm">{{ $t('configurator.step1.scanStep2') }}</p>
                </div>
                <div class="flex flex-col items-center gap-2">
                    <div class="border-2 border-muted rounded-xl p-3">
                        <img src="@/assets/images/qr.png" :alt="$t('configurator.step1.scan')" width="140"
                            height="140" />
                    </div>
                    <p class="text-muted-foreground text-xs">{{ $t('configurator.step1.qrCodeText') }}</p>
                </div>
            </div>
            <div v-else class="flex flex-col gap-2">
                <h3 class="text-sm">{{ $t('configurator.step1.detectPhone') }}</h3>
                <UButton size="lg" class="gap-4 px-4 py-0 justify-start" variant="outline" @click="detectPhone">
                    <Scan class="size-5" />
                    <span class="text-sm">{{ $t('configurator.step1.detectPhoneButton') }}</span>
                </UButton>
            </div>
            <div class="flex flex-col">
                <UAlert class="bg-muted/50 py-2 px-4 text-black" :title="$t('configurator.step1.checkCompatibility')"
                    icon="i-heroicons-information-circle-20-solid">
                    <p class="text-muted-foreground text-sm">{{ $t('configurator.step1.checkCompatibilityDescription')
                    }}</p>
                </UAlert>
            </div>
            <USeparator size="xs" />
        </div>
        <slot name="footer" />
    </UPageCard>
</template>

<script setup>
import { Search, Scan } from 'lucide-vue-next'
import { useConfiguratorStore } from '@/stores/configurator'
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'

const configuratorStore = useConfiguratorStore()
const { configurator } = storeToRefs(configuratorStore)

const phoneModel = computed({
    get: () => configurator.value.data.phoneModel,
    set: (value) => {
        configuratorStore.setData({ phoneModel: value })
    }
})

const checkCompatibility = () => {
    console.log(phoneModel.value)
}

const setPhoneModel = (model) => {
    configuratorStore.setData({ phoneModel: model })
}

//MOBILE HANDLER
const width = ref(window.innerWidth)

const onResize = () => {
    width.value = window.innerWidth
}

onMounted(() => window.addEventListener('resize', onResize))
onBeforeUnmount(() => window.removeEventListener('resize', onResize))

const isMobile = computed(() => width.value < 768)

const detectPhone = () => {
    //TODO: Implement phone detection
    phoneModel.value = 'iPhone 14 Pro'
}
</script>