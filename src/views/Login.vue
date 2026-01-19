<template>
    <UContainer class="max-w-screen-lg mx-auto px-4">
        <div class="grid lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2 space-y-6">
                <UCard class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl p-6">
                    <UTabs color="primary" :items="tabItems" v-model="activeTab" :ui="{
                        list: 'bg-card',
                        trigger: 'data-[state=inactive]:bg-card data-[state=inactive]:text-[#1C337F] data-[state=active]:text-[#1C337F] data-[state=active]:bg-[#E8EAF2] rounded-xl'
                    }" />
                    <template v-if="activeTab === 'login'">
                        <LoginCard @continueAsGuest="continueAsGuest" />
                    </template>
                    <template v-if="activeTab === 'register'">
                        <RegisterCard @continueAsGuest="continueAsGuest" />
                    </template>
                </UCard>
            </div>
            <div class="lg:col-span-1">
                <UCard class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl">
                    <template #header>
                        <h2 class="text-md">{{ $t('auth.benefits.title') }}</h2>
                    </template>
                    <div class="flex flex-col gap-2 px-6 pb-6 space-y-4">
                        <div class="flex flex-row items-start gap-3">
                            <div class="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <Zap class="size-5 text-primary" />
                            </div>
                            <div class="flex flex-col gap-1">
                                <h3 class="text-md font-medium">{{ $t('auth.benefits.fasterPurchases') }}</h3>
                                <p class="text-sm text-muted-foreground">{{ $t('auth.benefits.fasterPurchasesDesc') }}
                                </p>
                            </div>
                        </div>
                        <div class="flex flex-row items-start gap-3">
                            <div class="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <Gift class="size-5 text-primary" />
                            </div>
                            <div class="flex flex-col gap-1">
                                <h3 class="text-md font-medium">{{ $t('auth.benefits.exclusivePromotions') }}</h3>
                                <p class="text-sm text-muted-foreground">{{ $t('auth.benefits.exclusivePromotionsDesc')
                                    }}</p>
                            </div>
                        </div>
                        <div class="flex flex-row items-start gap-3">
                            <div class="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <Shield class="size-5 text-primary" />
                            </div>
                            <div class="flex flex-col gap-1">
                                <h3 class="text-md font-medium">{{ $t('auth.benefits.orderHistory') }}</h3>
                                <p class="text-sm text-muted-foreground">{{ $t('auth.benefits.orderHistoryDesc') }}</p>
                            </div>
                        </div>
                    </div>
                </UCard>
            </div>
        </div>
    </UContainer>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import { Shield, Zap, Gift } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

const i18n = useI18n()

const router = useRouter()

const tabItems = ref([
    {
        label: i18n.t('auth.login'),
        value: 'login'
    },
    {
        label: i18n.t('auth.register'),
        value: 'register'
    }
])

const activeTab = ref('login')

const continueAsGuest = () => {
    router.push('/checkout')
}
</script>