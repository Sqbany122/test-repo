<template>
    <UCard class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl">
        <template #header>
            <h2 class="text-md">{{ $t('auth.registerCard.title') }}</h2>
            <p class="text-md text-muted-foreground">{{ $t('auth.registerCard.description') }}</p>
        </template>
        <div class="flex flex-col gap-2 px-6 pb-6 space-y-4">
            <div class="space-y-4">
                <div class="space-y-2">
                    <UFormField :label="$t('auth.registerCard.fullName')">
                        <UInput class="w-full" v-model="name" size="lg" placeholder="Jan Kowalski">
                            <template #leading>
                                <User class="size-4 text-muted-foreground" />
                            </template>
                        </UInput>
                    </UFormField>
                </div>
                <div class="space-y-2">
                    <UFormField :label="$t('auth.registerCard.email')">
                        <UInput class="w-full" v-model="email" size="lg" placeholder="twoj@email.com">
                            <template #leading>
                                <Mail class="size-4 text-muted-foreground" />
                            </template>
                        </UInput>
                    </UFormField>
                </div>
                <div class="space-y-2">
                    <UFormField :label="$t('auth.registerCard.phoneNumber')">
                        <UInput class="w-full" v-model="phone" size="lg" placeholder="+48 123 456 789">
                            <template #leading>
                                <Phone class="size-4 text-muted-foreground" />
                            </template>
                        </UInput>
                    </UFormField>
                </div>
                <div class="space-y-2">
                    <UFormField :label="$t('auth.registerCard.password')" :help="$t('auth.registerCard.passwordHint')">
                        <UInput class="w-full" v-model="password" size="lg" placeholder="••••••••" type="password">
                            <template #leading>
                                <Lock class="size-4 text-muted-foreground" />
                            </template>
                        </UInput>
                    </UFormField>
                </div>
            </div>
            <div class="space-y-4">
                <div class="space-y-2">
                    <UCheckbox v-model="acceptPrivacyPolicy">
                        <template #label>
                            {{ $t('auth.registerCard.acceptTerms') }} <span
                                class="text-primary hover:underline cursor-pointer">{{ $t('auth.registerCard.termsLink')
                                }}</span> i <span class="text-primary hover:underline cursor-pointer">{{
                                    $t('auth.registerCard.privacyLink') }}</span>
                        </template>
                    </UCheckbox>
                    <UCheckbox v-model="acceptPromotions">
                        <template #label>
                            {{ $t('auth.registerCard.acceptPromotions') }}
                        </template>
                    </UCheckbox>
                </div>
            </div>
            <UButton class="w-full cursor-pointer rounded-md" color="primary">
                {{ $t('auth.registerCard.registerButton') }}
            </UButton>
            <div>
                <USeparator :label="$t('auth.registerCard.orRegisterWith')" :ui="{
                    label: 'text-xs text-muted-foreground'
                }" />
                <div class="grid grid-cols-2 gap-3 mt-6">
                    <UButton class="w-full cursor-pointer rounded-md" variant="outline" @click="loginWithGoogle">
                        <Google class="size-4 text-muted-foreground" />
                        {{ $t('auth.registerCard.google') }}
                    </UButton>
                    <UButton class="w-full cursor-pointer rounded-md" variant="outline" @click="loginWithFacebook">
                        <Facebook class="size-4 text-muted-foreground" />
                        {{ $t('auth.registerCard.facebook') }}
                    </UButton>
                </div>
            </div>
            <div>
                <USeparator :label="$t('auth.registerCard.or')" :ui="{
                    label: 'text-xs text-muted-foreground'
                }" />
                <div class="flex flex-col items-center justify-center mt-6">
                    <UButton class="w-full cursor-pointer rounded-md gap-4" variant="outline" @click="continueAsGuest">
                        <ShoppingBag class="size-4" />
                        {{ $t('auth.registerCard.continueAsGuest') }}
                    </UButton>
                    <p class="text-xs text-muted-foreground mt-2">{{ $t('auth.registerCard.continueAsGuestDescription')
                    }}</p>
                </div>
            </div>
        </div>
    </UCard>
</template>

<script setup>
import { Mail, Lock, User, Phone, ShoppingBag } from 'lucide-vue-next'

const emit = defineEmits(['continueAsGuest'])

const continueAsGuest = () => {
    emit('continueAsGuest')
}
</script>