<template>
    <DefaultView>
        <template #title>
            <h1>Program lojalnościowy</h1>
        </template>
        <template #description>
            Zobacz historię swoich punktów w programie lojalnościowym
        </template>
        <template #actions>
            <UButton variant="outline" color="primary" size="sm" @click="isTransferModalOpen = true">
                <span>Przekaż złotówki</span>
            </UButton>
        </template>
        <template #body>
            <div class="grid grid-cols-3 gap-2">
                <div
                    class="flex flex-col col-span-2 gap-2 bg-gradient-to-r from-[#192D72] to-[#495B98] py-2 px-4 rounded-16 text-white">
                    <div class="flex flex-row items-center justify-between">
                        <div class="flex flex-row items-center">
                            <span class="text-[12px] font-normal mr-2">Twój poziom to:</span>
                            <span class="text-[24px] font-semibold flex flex-row items-center gap-1">
                                <Star class="size-7" />
                                Silver
                            </span>
                        </div>
                        <div class="flex flex-row items-center gap-2 font-[#F9F5F0]">
                            <span class="text-[12px] font-normal">Następny poziom:</span>
                            <span class="text-[18px] font-semibold">Gold</span>
                        </div>
                    </div>
                    <div class="flex flex-row items-center justify-between">
                        <UProgress :model-value="325" :max="800" class="w-full"
                            :ui="{ indicator: 'bg-[#D9214E] rounded-full' }" />
                    </div>
                    <div class="flex flex-row items-center justify-between p-0">
                        <span class="text-[16px] font-semibold">Zebrane złotówki:</span>
                        <span class="text-[18px] font-semibold">325 / 800 punktów</span>
                    </div>
                    <USeparator class="my-2" />
                    <div class="flex flex-row items-center gap-4">
                        <div class="flex flex-row items-center gap-2">
                            <CreditCard class="size-5" />
                            <span class="text-[12px] font-normal">
                                Złotówki do wykorzystania:
                            </span>
                            <span class="text-[18px] font-semibold">300</span>
                        </div>
                        <div class="flex flex-row items-center gap-2">
                            <CreditCard class="size-5" />
                            <span class="text-[12px] font-normal">
                                Złotówki oczekujące:
                            </span>
                            <span class="text-[18px] font-semibold">25</span>
                        </div>
                    </div>
                </div>
                <div class="flex flex-col col-span-1 gap-4 bg-[#F9F5F0] p-4 rounded-16 text-dark">
                    <div class="flex flex-row items-center justify-between">
                        <div class="flex flex-row items-center gap-2">
                            <Star class="size-6" />
                            <span class="text-[16px] font-semibold">Poziom Silver</span>
                        </div>
                        <UButton variant="ghost" color="primary" class="py-0 px-4">
                            <CircleQuestionMark class="size-5 text-dark" />
                        </UButton>
                    </div>
                    <div class="flex flex-col ml-2">
                        <ul class="list-disc list-inside text-[14px]">
                            <li>
                                <span class="font-semibold">Stały rabat 2% </span>
                                <span class="font-normal">na zakup nowych kart SIM</span>
                            </li>
                            <li>
                                <span class="font-semibold">Darmowa aktywacja eSIM </span>
                                <span class="font-normal">– nie płacisz za uruchomienie usługi</span>
                            </li>
                            <li>
                                <span class="font-semibold">Dłuższa ważność punktów </span>
                                <span class="font-normal">– zgromadzone „złotówki” zachowują ważność przez
                                    18 miesięcy</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <USeparator class="my-4" />
            <h2 class="text-[20px] font-semibold">Historia transakcji</h2>
            <table class="w-full border-separate border-spacing-y-3">
                <thead class="text-left">
                    <tr class="text-[14px] text-dark">
                        <th class="p-3 font-normal w-auto">Typ transakcji</th>
                        <th class="p-3 font-normal">Numer transakcji</th>
                        <th class="p-3 font-normal">Data transakcji</th>
                        <th class="p-3 font-normal">Złotówki</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in loyalityProgram" :key="item.id" class="ring ring-default rounded-16 text-[14px]">
                        <td class="p-3 text-dark">{{ types[item.type] }}</td>
                        <td class="p-3 text-dark">{{ item.orderNumber }}</td>
                        <td class="p-3 text-dark">{{ item.date }}</td>
                        <td class="p-3 text-dark flex flex-row items-center gap-2">
                            <CreditCard class="size-5" />
                            +{{ item.points }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </template>
        <template #footer>
            <USeparator class="my-4" />
            <UButton variant="outline" color="primary" size="sm">
                <span>Przekaż punkty</span>
            </UButton>
        </template>
    </DefaultView>
    <PageModal :isOpen="isTransferModalOpen" @close="isTransferModalOpen = false">
        <template #header>
            <div class="flex flex-row items-center justify-between w-full">
                <h2 class="text-[20px] font-semibold">Przekaż złotówki</h2>
                <UButton variant="ghost" color="primary" size="sm" class="px-2" @click="isTransferModalOpen = false">
                    <X class="size-5" />
                </UButton>
            </div>
        </template>
        <template #body>
            <div class="flex flex-col gap-4 mb-6">
                <p class="text-[14px] font-normal">
                    Przekaż złotówki na swoje konto bankowe lub kartę płatniczą.
                </p>
            </div>
            <div class="flex flex-col gap-4">
                <FloatingInput v-model="amount" label="Ilość złotówek" class="w-full" />
                <FloatingInput v-model="email" label="Adres e-mail" class="w-full" />
                <UCheckbox v-model="isAgree" label="Potwierdzam przekazanie złotówek" />
                <UButton variant="solid" color="primary" class="w-full">
                    Przekaż złotówki
                </UButton>
                <UButton variant="outline" color="primary" class="w-full" @click="isTransferModalOpen = false">
                    Anuluj
                </UButton>
            </div>
        </template>
    </PageModal>
</template>

<script setup>
import DefaultView from '../DefaultView.vue'
import { useLoyalityProgramQuery } from '@/services/account/useLoyalityProgramQuery'
import { Star, CreditCard, CircleQuestionMark, X } from 'lucide-vue-next'
import { ref } from 'vue'
import PageModal from '@/components/layout/PageModal.vue'

const { data: loyalityProgram } = useLoyalityProgramQuery()
const isTransferModalOpen = ref(false)

const types = {
    purchase: 'Zakup',
    refund: 'Zwrot',
    bonus: 'Bonus'
}

const amount = ref(0)
</script>