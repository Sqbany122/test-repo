<template>
    <div class="flex flex-col gap-2 space-y-4 mt-4">
        <div class="space-y-4">
            <h2 class="text-lg">{{ $t('auth.loginCard.title') }}</h2>
            <div class="space-y-2">
                <UFormField help="Wpisz adres e-mail użyty przy rejestracji">
                    <UInput class="w-full" v-model="email" color="primary" variant="outline" placeholder="Adres e-mail">
                    </UInput>
                </UFormField>
            </div>
            <div class="space-y-2">
                <UFormField help="Wpisz hasło">
                    <UInput class="w-full" v-model="password" color="primary" variant="outline" placeholder="Hasło"
                        type="password">
                    </UInput>
                </UFormField>
            </div>
            <UButton class="w-full" color="blue" variant="solid" @click="handleLogin">
                Zaloguj się
            </UButton>
            <UButton class="w-full" color="primary" variant="ghost">
                Nie pamiętam hasła
            </UButton>
        </div>
        <div>
            <USeparator label="lub zaloguj się za pomocą" :ui="{
                label: 'text-[14px] font-normal text-primary-500'
            }" />
            <div class="flex flex-col gap-3 mt-6">
                <UButton class="w-full" color="primary" variant="outline" @click="loginWithEmail">
                    <KeyRound class="size-5" />
                    Jednorazowy kod e-mail
                </UButton>
                <UButton class="w-full" variant="outline" @click="loginWithPhone">
                    <Smartphone class="size-5" />
                    Numer telefonu
                </UButton>
                <UButton class="w-full" variant="outline" @click="loginWithFacebook">
                    <Globe class="size-5" />
                    Konto Google
                </UButton>
                <UButton class="w-full" variant="outline" @click="loginWithFacebook">
                    <Globe class="size-5" />
                    Konto WhatsApp
                </UButton>
            </div>
        </div>
        <div>
            <USeparator :label="$t('auth.loginCard.or')" :ui="{
                label: 'text-xs text-muted-foreground'
            }" />
            <div class="flex flex-col items-center justify-center mt-6">
                <UButton class="w-full" variant="outline" color="primary" @click="continueAsGuest">
                    <ShoppingBag class="size-5" />
                    Kontynuuj jako gość
                </UButton>
                <p class="text-[14px] text-muted-foreground mt-2">Możesz kontynuować bez zakładania konta</p>
            </div>
        </div>
    </div>
    <LoginOtpModal v-model="isOtpModalOpen" :handleLogin="handleLogin" />
    <LoginOtpEmail v-model="isOtpEmailModalOpen" :handleLogin="handleLogin" />
</template>

<script setup>
import { Smartphone, KeyRound, ShoppingBag, Globe } from 'lucide-vue-next'
import { useUserStore } from '@/stores/user'
import { useRouter, useRoute } from 'vue-router'
import { ref } from 'vue'
import LoginOtpModal from './LoginOtpModal.vue'
import LoginOtpEmail from './LoginOtpEmailModal.vue'

const isOtpModalOpen = ref(false)
const isOtpEmailModalOpen = ref(false)

const router = useRouter()
const route = useRoute()

const emit = defineEmits(['continueAsGuest'])

const continueAsGuest = () => {
    emit('continueAsGuest')
}

const userStore = useUserStore()

const handleLogin = () => {
    userStore.login({})

    const redirectPath = route.query.redirect || '/'
    router.push(redirectPath)
}

const loginWithPhone = () => {
    isOtpModalOpen.value = true
}

const loginWithEmail = () => {
    isOtpEmailModalOpen.value = true
}
</script>