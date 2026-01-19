<template>
    <div>
        <DefaultView>
            <template #title>
                <h1>Portfel</h1>
            </template>
            <template #description>
                <span>Zarządzaj swoim portfelem</span>
            </template>
            <template #body>
                <EmptyView description="Nie masz żadnych transakcji w portfelu" />
            </template>
        </DefaultView>
    </div>
</template>

<script setup>
import DefaultView from '../DefaultView.vue'
import EmptyView from '@/components/account/EmptyView.vue'
</script>