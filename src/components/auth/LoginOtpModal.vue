<template>
    <PageModal :isOpen="modelValue" @close="$emit('update:modelValue', false)" contentClass="max-w-[424px] top-1/4">
        <template #header>
            <div class="flex flex-row items-center justify-between w-full">
                <h2 class="text-[24px] font-bold">Zaloguj się kodem OTP</h2>
                <UButton variant="ghost" color="primary" size="sm" class="px-2"
                    @click="$emit('update:modelValue', false)">
                    <X class="size-5" />
                </UButton>
            </div>
        </template>
        <template #body>
            <div v-if="!isOTPSent" class="flex flex-col gap-4">
                <p class="text-sm text-dark font-normal">Wpisz numer telefonu na który wyślemy kod OTP</p>
                <FloatingInput v-model="phone" label="Numer telefonu" class="w-full" required v-maska="'### ### ###'">
                    <template #helperText>
                        <p class="text-[12px] text-muted-foreground">Numer powinien składać się z 9 cyfr</p>
                    </template>
                </FloatingInput>
                <div class="flex flex-row gap-2">
                    <UButton class="w-full" color="blue" variant="solid" @click="sendOTPCode">
                        Wyślij kod
                    </UButton>
                    <UButton class="w-full" color="primary" variant="ghost" @click="$emit('update:modelValue', false)">
                        Anuluj
                    </UButton>
                </div>
            </div>
            <div v-else class="flex flex-col gap-4">
                <p class="text-sm text-dark font-normal">Wpisz otrzymany kod</p>
                <UPinInput class="w-full justify-center" v-model="otp" type="text" length="4" :ui="{
                    root: 'flex flex-row gap-5',
                    base: 'rounded-xl h-[48px] w-[40px] gap-5 ring-1 ring-[#1A337F] text-[16px]'
                }" />
                <p class="text-dark font-normal">Kod nie dotarł?</p>
                <UButton class="w-full" color="primary" variant="outline" @click="resendOTPCode">
                    Wyślij kod ponownie ({{ remainingTime }}s)
                </UButton>
                <div class="flex flex-row gap-2">
                    <UButton class="w-full" color="blue" variant="solid" @click="login">
                        Zaloguj się
                    </UButton>
                    <UButton class="w-full" color="primary" variant="ghost" @click="$emit('update:modelValue', false)">
                        Anuluj
                    </UButton>
                </div>
            </div>
        </template>
    </PageModal>
</template>

<script setup>
import { ref } from 'vue'
import { X } from 'lucide-vue-next'
import PageModal from '@/components/layout/PageModal.vue'
import FloatingInput from '@/components/common/FloatingInput.vue'
import { vMaska } from 'maska/vue'
import { useAppToast } from '@/composables/useAppToast'

const { showInfoToast } = useAppToast()

const isOTPSent = ref(false)
const remainingTime = ref(30)
const timer = ref(null)

const props = defineProps({
    modelValue: {
        type: Boolean,
        required: true
    },
    handleLogin: {
        type: Function,
        required: true
    }
})

defineEmits(['update:modelValue'])

const phone = ref('')
const otp = ref('')

const sendOTPCode = () => {
    isOTPSent.value = true
    console.log('Sending OTP to', phone.value)
    timer.value = setInterval(() => {
        remainingTime.value--
    }, 1000)
}

const resendOTPCode = () => {
    remainingTime.value = 30
    timer.value = setInterval(() => {
        remainingTime.value--
    }, 1000)
    sendOTPCode()
    showInfoToast('Kod został wysłany ponownie', 'Proszę sprawdzić swoją skrzynkę odbiorczą')
}

const login = () => {
    const otpValue = otp.value.join('')
    if (otpValue.length !== 4) {
        return
    }

    if (otpValue !== '0000') {
        showInfoToast('Nieprawidłowy kod OTP', 'Proszę spróbować ponownie')
        return
    }

    props.handleLogin()
}
</script>
