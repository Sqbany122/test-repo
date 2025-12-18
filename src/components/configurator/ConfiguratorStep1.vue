<template>
    <div>
        <UPageCard class="rounded-[32px]">
            <div class="flex flex-col gap-6">
                <!-- TITLE WITH ICON -->
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <Smartphone class="size-5 text-secondary" />
                    </div>
                    <div>
                        <h3 class="font-onest text-[24px] font-bold leading-[130%] text-[#1C337F]">{{
                            $t('configurator.step1.title') }}</h3>
                    </div>
                </div>

                <div class="flex flex-row gap-2">
                    <div class="bg-[#F9F5F0] rounded-xl py-[10px] px-3 flex gap-2 w-full">
                        <Info class="size-5 text-primary flex-shrink-0" />
                        <div>
                            <p class="font-onest text-[14px] font-normal leading-[150%] text-[#1F2937]">
                                {{
                                    $t('configurator.step1.alert')
                                }}
                            </p>
                        </div>
                    </div>
                </div>

                <!-- INPUT WITH BUTTON -->
                <div class="flex flex-col gap-2">
                    <label class="form-label">{{ $t('configurator.step1.phoneModel') }}</label>
                    <div class="flex flex-row gap-2">
                        <div class="form-group w-full mb-0">
                            <input type="text" class="input-base input-md w-full input-rounded-xl"
                                :placeholder="$t('configurator.step1.phoneModelPlaceholder')" v-model="phoneModel"
                                @update:model-value="setPhoneModel" />
                        </div>
                        <UButton size="lg" variant="outline" color="primary" class="" @click="checkCompatibility"
                            :disabled="!phoneModel">
                            <Search class="size-4" />
                            <span>{{ $t('configurator.step1.check') }}</span>
                        </UButton>
                    </div>
                    <span class="input-caption ml-2">
                        np. iPhone 14 Pro, Samsung Galaxy S23
                    </span>
                </div>

                <!-- SEPARATOR with "lub" text -->
                <div class="relative flex items-center">
                    <div class="flex-1 border-t border-[#E5E7EB]"></div>
                    <span
                        class="px-4 font-onest text-[14px] font-normal leading-[150%] text-muted-foreground">lub</span>
                    <div class="flex-1 border-t border-[#E5E7EB]"></div>
                </div>

                <!-- SCAN SECTION - DESKTOP -->
                <div v-if="!isMobile" class="flex flex-row gap-6 items-start justify-between">
                    <div class="flex-1">
                        <h3 class="font-onest text-[18px] font-bold leading-[135%] text-[#1C337F] mb-3">{{
                            $t('configurator.step1.scan') }}</h3>
                        <p class="font-onest text-[16px] font-normal leading-[150%] text-[#374151] mb-2">
                            {{ $t('configurator.step1.scanDescription') }}
                        </p>
                        <ol class="list-decimal list-inside space-y-1 ml-2">
                            <li class="font-onest text-[16px] font-normal leading-[150%] text-[#374151]">
                                {{ $t('configurator.step1.scanStep1') }}
                            </li>
                            <li class="font-onest text-[16px] font-normal leading-[150%] text-[#374151]">
                                {{ $t('configurator.step1.scanStep2') }}
                            </li>
                        </ol>
                    </div>
                    <div class="flex flex-col items-center gap-2">
                        <!-- QR CODE CONTAINER - 178px width, 180px height, 24px radius, 1px border #D1D6E5, padding 18px -->
                        <div
                            class="w-[178px] h-[180px] rounded-[24px] border border-[#D1D6E5] bg-white flex items-center justify-center">
                            <img src="@/assets/images/qr.png" :alt="$t('configurator.step1.scan')" width="150"
                                height="150" class="block" />
                        </div>
                    </div>
                </div>

                <!-- SCAN SECTION - MOBILE -->
                <div v-else class="flex flex-col gap-3">
                    <h3 class="font-onest text-[16px] font-semibold leading-[150%] text-primary">{{
                        $t('configurator.step1.detectPhone') }}</h3>
                    <button
                        class="input-base input-md flex items-center gap-3 justify-start hover:bg-primary-50 transition-colors"
                        @click="detectPhone">
                        <Scan class="size-5 text-primary" />
                        <span class="font-onest text-[14px] font-medium text-primary">{{
                            $t('configurator.step1.detectPhoneButton') }}</span>
                    </button>
                </div>
            </div>
        </UPageCard>

        <!-- FOOTER IN SEPARATE CARD -->
        <UPageCard class="rounded-[32px] mt-4">
            <div class="flex items-start justify-between gap-4">
                <div>
                    <slot name="footer-left" />
                </div>
                <div>
                    <slot name="footer-right" />
                </div>
            </div>
        </UPageCard>
    </div>
</template>

<script setup>
import { Search, Scan, Smartphone, Info } from 'lucide-vue-next'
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
