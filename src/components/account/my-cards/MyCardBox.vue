<template>
    <div class="flex flex-col gap-4 ring ring-default rounded-16 p-4">
        <div class="flex flex-row items-center justify-between">
            <div class="flex flex-row items-center gap-2">
                <h3 class="text-[16px] font-bold">Wakacje Hiszpania 2024</h3>
                <UBadge color="success" class="bg-success/20 font-semibold text-success" size="md">
                    Aktywna
                </UBadge>
                <UBadge color="neutral" class="bg-muted/50 font-normal text-primary" size="md">
                    <CardSim class="size-4" />
                    Fizyczna
                </UBadge>
                <UBadge color="neutral" class="bg-muted/50 font-normal text-primary" size="md">
                    AT&T
                </UBadge>
            </div>
            <div class="flex flex-row items-center gap-6">
                <div class="ring ring-default rounded-checkbox px-2">
                    <span class="text-[12px]">ORDER-2024-232332</span>
                </div>
                <QrCode class="size-5" />
                <CircleQuestionMark class="size-5" />
                <Wand class="size-5" />
            </div>
        </div>
        <div class="flex flex-row items-center gap-2">
            <div class="flex flex-row items-center gap-2">
                <span class="text-[12px] font-bold">Dodatki:</span>
                <div class="flex flex-row items-center gap-2">
                    <UBadge color="neutral" class="bg-muted/50 font-normal text-primary" size="md">
                        <Shield class="size-4" />
                        SMS
                    </UBadge>
                </div>
            </div>
        </div>
        <div class="flex flex-row items-center gap-2">
            <div class="grid grid-cols-3 gap-2 w-full">
                <div class="flex flex-col gap-2 bg-muted/70 rounded-16 py-2 px-4">
                    <span class="text-[12px] font-bold">Pakiet:</span>
                    <span>Europa + USA 3 GB</span>
                </div>
                <div class="flex flex-col gap-2 bg-muted/70 rounded-16 py-2 px-4">
                    <span class="text-[12px] font-bold">Wykorzystane dane:</span>
                    <UProgress :model-value="50" :max="100" class="w-full" />
                    <span class="text-[14px]">1.5 GB / 3 GB</span>
                </div>
                <div class="flex flex-col gap-2 bg-muted/70 rounded-16 py-2 px-4">
                    <span class="text-[12px] font-bold">Pozostały czas:</span>
                    <UProgress :model-value="18" :max="30" class="w-full" />
                    <span class="text-[14px]">18 z 30 dni</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import DefaultView from '@/views/account/DefaultView.vue'
import { QrCode, CardSim, CircleQuestionMark, Wand, Shield } from 'lucide-vue-next'
</script>