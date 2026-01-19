<template>
    <DefaultView>
        <template #title>
            <h1>Moje karty</h1>
        </template>
        <template #description>
            Zarządzaj swoimi kartami eSIM i fizycznymi
        </template>
        <template #body>
            <MyCardBox />
        </template>
        <template #actions>
            <UButton variant="outline" color="primary" size="sm" @click="isActivationModalOpen = true" class="mr-2">
                <span>Aktywuj kartę (Demo)</span>
            </UButton>
            <UButton variant="solid" color="blue" size="sm">
                <span>Kup nową kartę</span>
            </UButton>
        </template>
    </DefaultView>

    <CardActivationModal :isOpen="isActivationModalOpen" @close="isActivationModalOpen = false" />
</template>

<script setup>
import DefaultView from '../DefaultView.vue'
import MyCardBox from '@/components/account/my-cards/MyCardBox.vue'
import CardActivationModal from '@/components/account/my-cards/CardActivationModal.vue'
import { ref } from 'vue'

const isActivationModalOpen = ref(false)
</script>