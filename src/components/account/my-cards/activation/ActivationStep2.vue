<template>
    <div class="flex flex-col h-full justify-between">
        <div class="flex flex-row justify-between items-center mb-4">
            <div class="flex flex-col">
                <h2 class="text-[18px] font-bold">Potwierdzenie urządzenia</h2>
                <span class="text-[14px] font-normal text-dark">Potwierdź, że urządzenie jest kompatybilne z
                    e-SIM</span>
            </div>

            <slot name="steps" />
        </div>
        <div class="space-y-6">
            <div class="space-y-4">
                <h3 class="text-[16px] font-medium">Wpisz dane ręcznie</h3>
                <div class="grid grid-cols-2 gap-4">
                    <UFormField help="Wpisz numer IMEI" required :ui="{ help: 'ml-2 text-[12px]' }">
                        <UInput class="w-full ring-1 ring-[#1C337F] rounded-xl h-[48px]" variant="ghost" color="primary"
                            :ui="{ base: 'h-[48px] rounded-xl' }" placeholder="Numer IMEI*" v-model="state.imei" />
                    </UFormField>
                    <UFormField help="Wpisz numer EID" required :ui="{ help: 'ml-2 text-[12px]' }">
                        <UInput class="w-full ring-1 ring-[#1C337F] rounded-xl h-[48px]" variant="ghost" color="primary"
                            :ui="{ base: 'h-[48px] rounded-xl' }" placeholder="Numer EID*" v-model="state.eid" />
                    </UFormField>

                </div>
                <div class="bg-gray-50 p-4 rounded-lg flex gap-3 text-sm">
                    <p>Numery IMEI2 i EID znajdziesz, wpisując kod *#06# (gwiazdka kratka 06 kratka) na klawiaturze
                        telefonu, tak jakbyś dzwonił pod numer. Jeśli nie znajdziesz numeru EID, skontaktuj się z nami
                        na czacie.</p>
                </div>
                <p class="text-xs text-muted-foreground">*Pole wymagane</p>

                <USeparator label="lub" />

                <UFormField name="avatar" :error="avatarError">
                    <UFileUpload v-slot="{ open, removeFile }" v-model="state.avatar" accept="image/*">
                        <UButton v-if="!state.avatar" variant="ghost" color="primary" class="h-[48px]" @click="open">
                            Wczytaj zrzut ekranu
                            <Camera class="size-6" />
                        </UButton>

                        <div v-else class="flex items-center gap-3 w-full p-2 border rounded-xl border-[#1C337F]">
                            <UAvatar size="lg" :src="createObjectUrl(state.avatar)" icon="i-lucide-image" />
                            <div class="flex-1 min-w-0">
                                <p class="text-sm font-medium truncate">{{ state.avatar.name }}</p>
                                <p class="text-xs text-muted-foreground">{{ formatBytes(state.avatar.size) }}</p>
                            </div>
                            <UButton icon="i-heroicons-trash" color="red" variant="ghost" size="sm"
                                @click="() => { removeFile(); avatarError = '' }" />
                        </div>
                    </UFileUpload>
                </UFormField>
            </div>
        </div>

        <div class="mt-8 flex justify-between items-center">
            <slot name="footer-left" />
            <slot name="footer-right" />
        </div>
    </div>
</template>

<script setup>
import { Camera } from 'lucide-vue-next'
import { reactive, watch, ref } from 'vue'
import * as z from 'zod'

const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2MB
const MIN_DIMENSIONS = { width: 200, height: 200 }
const MAX_DIMENSIONS = { width: 4096, height: 4096 }
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']

const formatBytes = (bytes, decimals = 2) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const dm = decimals < 0 ? 0 : decimals
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i]
}

const schema = z.object({
    avatar: z
        .instanceof(File, {
            message: 'Proszę wybrać plik obrazu.'
        })
        .refine((file) => file.size <= MAX_FILE_SIZE, {
            message: `Obraz jest za duży. Proszę wybrać obraz mniejszy niż ${formatBytes(MAX_FILE_SIZE)}.`
        })
        .refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), {
            message: 'Proszę przesłać poprawny plik obrazu (JPEG, PNG lub WebP).'
        })
        .refine(
            (file) =>
                new Promise((resolve) => {
                    const reader = new FileReader()
                    reader.onload = (e) => {
                        const img = new Image()
                        img.onload = () => {
                            const meetsDimensions =
                                img.width >= MIN_DIMENSIONS.width &&
                                img.height >= MIN_DIMENSIONS.height &&
                                img.width <= MAX_DIMENSIONS.width &&
                                img.height <= MAX_DIMENSIONS.height
                            resolve(meetsDimensions)
                        }
                        img.src = e.target?.result
                    }
                    reader.readAsDataURL(file)
                }),
            {
                message: `Wymiary obrazu są nieprawidłowe. Proszę przesłać obraz o wymiarach pomiędzy ${MIN_DIMENSIONS.width}x${MIN_DIMENSIONS.height} a ${MAX_DIMENSIONS.width}x${MAX_DIMENSIONS.height} pikseli.`
            }
        )
})

const state = reactive({
    eid: '',
    imei: '',
    avatar: undefined
})

const avatarError = ref('')
const isAvatarValid = ref(false)

const createObjectUrl = (file) => {
    return URL.createObjectURL(file)
}

const validateAvatar = async () => {
    if (!state.avatar) {
        isAvatarValid.value = false
        avatarError.value = ''
        return
    }

    try {
        await schema.parseAsync({ avatar: state.avatar })
        isAvatarValid.value = true
        avatarError.value = ''
    } catch (e) {
        isAvatarValid.value = false
        if (e instanceof z.ZodError) {
            avatarError.value = e.errors[0].message
        }
    }
}

watch(() => state.avatar, validateAvatar)

const emit = defineEmits(['update:isValid'])

watch([() => state.eid, () => state.imei, isAvatarValid], () => {
    const isManualValid = !!state.eid && !!state.imei
    emit('update:isValid', isManualValid || isAvatarValid.value)
}, { immediate: true })
</script>