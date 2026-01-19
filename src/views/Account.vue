<template>
    <UContainer class="max-w-[1392px] mx-auto px-4">
        <div class="grid lg:grid-cols-5 gap-3 mb-12">
            <div class="lg:col-span-1">
                <UCard class="px-2 py-2">
                    <UTabs :items="menuItems" orientation="vertical" variant="pill" :ui="{
                        root: 'block items-start',
                        list: 'bg-card gap-2',
                        trigger: 'data-[state=inactive]:bg-card data-[state=inactive]:text-[#1C337F] data-[state=active]:text-[#1C337F] data-[state=active]:bg-[#E8EAF2] rounded-16 w-full py-3'
                    }" @update:modelValue="navigateTo($event)" />
                </UCard>
                <UButton class="w-full mt-2" variant="outline" color="primary" @click="logout">
                    Wyloguj się
                </UButton>
            </div>
            <div class="lg:col-span-4">
                <router-view />
            </div>
        </div>
    </UContainer>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
const router = useRouter()
const userStore = useUserStore()

const logout = () => {
    userStore.logout()
    router.push('/login')
}

const navigateTo = (key) => {
    const navigateToRoute = menuItems[key].route
    router.push(navigateToRoute)
}

const menuItems = [
    {
        label: 'Moje karty',
        icon: 'i-lucide-card-sim',
        route: '/account/my-cards'
    },
    {
        label: 'Moje zamówienia',
        icon: 'i-lucide-shopping-bag',
        route: '/account/my-orders'
    },
    {
        label: 'Program lojalnościowy',
        icon: 'i-lucide-award',
        route: '/account/loyalty-program'
    },
    {
        label: 'Portfel',
        icon: 'i-lucide-wallet',
        route: '/account/wallet'
    },
    {
        label: 'Dokumenty',
        icon: 'i-lucide-file-text',
        route: '/account/documents'
    },
    {
        label: 'Moje sprawy',
        icon: 'i-lucide-message-circle',
        route: '/account/issues'
    },
    {
        label: 'Grupy',
        icon: 'i-lucide-users',
        route: '/account/groups'
    },
    {
        label: 'Polisy ubezpieczeniowe',
        icon: 'i-lucide-shield',
        route: '/account/insurance-policies'
    },
    {
        label: 'Puste karty SIM',
        icon: 'i-lucide-card-sim',
        route: '/account/empty-cards'
    },
    {
        label: 'Moje konto',
        icon: 'i-lucide-user',
        route: '/account/my-account'
    }
]
</script>