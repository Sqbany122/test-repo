<template>
    <div class="flex flex-col gap-2 space-y-4 mt-4">
        <div class="space-y-4">
            <div class="space-y-2">
                <h2 class="text-lg">{{ $t('auth.registerCard.title') }}</h2>
                <p class="text-[14px] text-muted-foreground">Podaj dane potrzebne do rejestracji. Na adres e-mail
                    wyślemy
                    link
                    potwierdzający rejestrację.</p>
            </div>
            <div class="space-y-2">
                <UFormField help="Wpisz adres e-mail">
                    <UInput class="w-full" color="primary" variant="outline" v-model="email" size="lg"
                        placeholder="Adres e-mail">
                    </UInput>
                </UFormField>
            </div>
            <div class="space-y-2">
                <UFormField help="Wpisz numer telefonu">
                    <UInput class="w-full" color="primary" variant="outline" v-model="phone" size="lg"
                        placeholder="Numer telefonu">
                    </UInput>
                </UFormField>
            </div>
            <div class="space-y-2">
                <UFormField help="Wpisz hasło">
                    <UInput class="w-full" color="primary" variant="outline" v-model="password" size="lg"
                        placeholder="Hasło">
                    </UInput>
                </UFormField>
            </div>
            <div class="space-y-2">
                <UFormField help="Wpisz ponownie hasło">
                    <UInput class="w-full" color="primary" variant="outline" v-model="confirmPassword" size="lg"
                        placeholder="Potwierdź hasło" type="password">
                    </UInput>
                </UFormField>
            </div>
        </div>
        <UButton class="w-full" color="blue" variant="solid" @click="handleRegister">
            Załóż konto
        </UButton>
        <div>
            <USeparator label="lub załóż konto za pomocą" :ui="{
                label: 'text-[14px] text-primary-500 font-normal'
            }" />
            <div class="flex flex-col gap-3 mt-6">
                <UButton class="w-full" variant="outline" color="primary" @click="loginWithGoogle">
                    Konto Google
                </UButton>
            </div>
        </div>
        <div>
            <USeparator :label="$t('auth.registerCard.or')" :ui="{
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
</template>

<script setup>
import { Mail, Lock, User, Phone, ShoppingBag } from 'lucide-vue-next'

const emit = defineEmits(['continueAsGuest'])

const continueAsGuest = () => {
    emit('continueAsGuest')
}
</script>