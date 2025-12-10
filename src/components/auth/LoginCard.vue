<template>
    <UCard class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl">
        <template #header>
            <h2 class="text-md">{{ $t('auth.loginCard.title') }}</h2>
            <p class="text-md text-muted-foreground">{{ $t('auth.loginCard.description') }}</p>
        </template>
        <div class="flex flex-col gap-2 px-6 pb-6 space-y-4">
            <div class="space-y-4">
                <div class="space-y-2">
                    <UFormField :label="$t('auth.loginCard.email')">
                        <UInput class="w-full" v-model="email" size="lg" placeholder="twoj@email.com">
                            <template #leading>
                                <Mail class="size-4 text-muted-foreground" />
                            </template>
                        </UInput>
                    </UFormField>
                </div>
                <div class="space-y-2">
                    <UFormField :label="$t('auth.loginCard.password')">
                        <template #hint>
                            <p class="text-sm text-primary hover:underline cursor-pointer">{{
                                $t('auth.loginCard.forgotPassword') }}</p>
                        </template>
                        <UInput class="w-full" v-model="password" size="lg" placeholder="••••••••" type="password">
                            <template #leading>
                                <Lock class="size-4 text-muted-foreground" />
                            </template>
                        </UInput>
                    </UFormField>
                </div>
                <UCheckbox v-model="remember" :label="$t('auth.loginCard.rememberMe')" />
                <UButton class="w-full cursor-pointer rounded-md" color="primary" @click="handleLogin">{{
                    $t('auth.loginCard.loginButton') }}
                </UButton>
            </div>
            <div>
                <USeparator :label="$t('auth.loginCard.orLoginWith')" :ui="{
                    label: 'text-xs text-muted-foreground'
                }" />
                <div class="grid grid-cols-2 gap-3 mt-6">
                    <UButton class="w-full cursor-pointer rounded-md" variant="outline" @click="loginWithGoogle">
                        <Google class="size-4 text-muted-foreground" />
                        {{ $t('auth.loginCard.google') }}
                    </UButton>
                    <UButton class="w-full cursor-pointer rounded-md" variant="outline" @click="loginWithFacebook">
                        <Facebook class="size-4 text-muted-foreground" />
                        {{ $t('auth.loginCard.facebook') }}
                    </UButton>
                </div>
            </div>
            <div>
                <USeparator :label="$t('auth.loginCard.or')" :ui="{
                    label: 'text-xs text-muted-foreground'
                }" />
                <div class="flex flex-col items-center justify-center mt-6">
                    <UButton class="w-full cursor-pointer rounded-md gap-4" variant="outline" @click="continueAsGuest">
                        <ShoppingBag class="size-4" />
                        {{ $t('auth.loginCard.continueAsGuest') }}
                    </UButton>
                    <p class="text-xs text-muted-foreground mt-2">{{ $t('auth.loginCard.continueAsGuestDescription') }}
                    </p>
                </div>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { Mail, Lock, ShoppingBag } from 'lucide-vue-next'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'

const router = useRouter()

const emit = defineEmits(['continueAsGuest'])

const continueAsGuest = () => {
    emit('continueAsGuest')
}

const userStore = useUserStore()

const handleLogin = () => {
    userStore.login({})

    router.push('/checkout')
}
</script>